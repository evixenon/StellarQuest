/**
 * Reading timer — mount on #reading-timer (or [data-reading-timer]).
 *
 * Optional attributes:
 *   data-passage=".passage"   CSS selector for word count (default .passage)
 *   data-lesson="0009"        label in the report
 *
 * Layout: Start/Reset + clock above the passage; Finished button below it.
 * Soft WPM bands are reference-only for technical English, not a grade.
 */
(function () {
  var BANDS = [
    { minWpm: 120, id: 'comfortable', label: 'Comfortable pace', hint: 'First-pass technical reading felt fluid.' },
    { minWpm: 70, id: 'steady', label: 'Steady / working pace', hint: 'Typical for careful L2 technical English.' },
    { minWpm: 40, id: 'effortful', label: 'Effortful', hint: 'Slow but workable — common on unfamiliar topics.' },
    { minWpm: 0, id: 'very-slow', label: 'Very slow', hint: 'Heavy load — check concentration or concept density, not just English.' }
  ];

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function countWords(text) {
    var t = (text || '').replace(/\s+/g, ' ').trim();
    if (!t) return 0;
    return t.split(' ').length;
  }

  function formatTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function bandFor(wpm) {
    for (var i = 0; i < BANDS.length; i++) {
      if (wpm >= BANDS[i].minWpm) return BANDS[i];
    }
    return BANDS[BANDS.length - 1];
  }

  function uniqueId(prefix) {
    return prefix + '-' + Math.random().toString(36).slice(2, 9);
  }

  function init(el) {
    if (el.getAttribute('data-ready')) return;
    el.setAttribute('data-ready', '1');

    var passageSel = el.getAttribute('data-passage') || '.passage';
    var lesson = el.getAttribute('data-lesson') || 'reading';
    var passage = $(passageSel);
    var words = passage ? countWords(passage.textContent) : 0;

    var clockId = uniqueId('rt-clock');
    var startId = uniqueId('rt-start');
    var doneId = uniqueId('rt-done');
    var resetId = uniqueId('rt-reset');
    var reportId = uniqueId('rt-report');

    var state = {
      running: false,
      startMs: 0,
      elapsedSec: 0,
      tick: null
    };

    el.className = (el.className ? el.className + ' ' : '') + 'reading-timer';
    el.innerHTML =
      '<div class="reading-timer-bar">' +
      '<span class="reading-timer-label">Passage timer</span>' +
      '<span class="reading-timer-clock" id="' +
      clockId +
      '">0:00</span>' +
      '<span class="reading-timer-meta">' +
      words +
      ' words</span>' +
      '</div>' +
      '<div class="reading-timer-actions">' +
      '<button type="button" class="rt-btn" id="' +
      startId +
      '">Start reading</button>' +
      '<button type="button" class="rt-btn rt-btn-ghost" id="' +
      resetId +
      '">Reset</button>' +
      '</div>';

    var footer = document.createElement('div');
    footer.className = 'reading-timer-footer';
    footer.innerHTML =
      '<button type="button" class="rt-btn rt-btn-done" id="' +
      doneId +
      '" disabled>Finished passage</button>' +
      '<div class="reading-timer-report" id="' +
      reportId +
      '" hidden></div>';

    if (passage && passage.parentNode) {
      passage.parentNode.insertBefore(footer, passage.nextSibling);
    } else {
      el.appendChild(footer);
    }

    var clock = document.getElementById(clockId);
    var startBtn = document.getElementById(startId);
    var doneBtn = document.getElementById(doneId);
    var resetBtn = document.getElementById(resetId);
    var report = document.getElementById(reportId);

    function renderClock() {
      clock.textContent = formatTime(state.elapsedSec);
    }

    function stopTick() {
      if (state.tick) {
        clearInterval(state.tick);
        state.tick = null;
      }
    }

    function start() {
      if (state.running) return;
      state.running = true;
      state.startMs = Date.now() - state.elapsedSec * 1000;
      startBtn.disabled = true;
      startBtn.textContent = 'Reading…';
      doneBtn.disabled = false;
      report.hidden = true;
      state.tick = setInterval(function () {
        state.elapsedSec = (Date.now() - state.startMs) / 1000;
        renderClock();
      }, 200);
    }

    function finish() {
      if (!state.running && state.elapsedSec <= 0) return;
      stopTick();
      state.running = false;
      state.elapsedSec = Math.max(state.elapsedSec, (Date.now() - state.startMs) / 1000);
      renderClock();
      startBtn.disabled = false;
      startBtn.textContent = 'Start again';
      doneBtn.disabled = true;

      var sec = state.elapsedSec;
      var wpm = sec > 0 ? Math.round((words / sec) * 60) : 0;
      var band = bandFor(wpm);
      var reportText = [
        'Reading timer (' + lesson + ')',
        'Words: ' + words,
        'Time: ' + formatTime(sec) + ' (' + Math.round(sec) + 's)',
        'Pace: ~' + wpm + ' WPM',
        'Band: ' + band.label + ' — ' + band.hint,
        'Note: reference only; comprehension checks matter more than speed.',
        'Paste this to your teacher with quiz / write-back results.'
      ].join('\n');

      report.hidden = false;
      report.innerHTML =
        '<p class="rt-band rt-band-' +
        band.id +
        '"><strong>' +
        band.label +
        '</strong> · ~' +
        wpm +
        ' WPM · ' +
        formatTime(sec) +
        '</p>' +
        '<p class="rt-hint">' +
        band.hint +
        ' Unfamiliar domain usually lands slower — that is expected.</p>' +
        '<pre class="copy-box">' +
        reportText.replace(/</g, '&lt;') +
        '</pre>' +
        '<button type="button" class="rt-btn" data-rt-copy>Copy report</button>';

      var copyBtn = report.querySelector('[data-rt-copy]');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          function ok() {
            copyBtn.textContent = 'Copied';
            setTimeout(function () {
              copyBtn.textContent = 'Copy report';
            }, 1500);
          }
          function fallbackCopy() {
            var ta = document.createElement('textarea');
            ta.value = reportText;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            try {
              if (document.execCommand('copy')) {
                ok();
              } else {
                window.prompt('Copy:', reportText);
              }
            } catch (err) {
              window.prompt('Copy:', reportText);
            }
            document.body.removeChild(ta);
          }
          // file:// often blocks navigator.clipboard — try it, then fall back
          if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
            navigator.clipboard.writeText(reportText).then(ok, fallbackCopy);
          } else {
            fallbackCopy();
          }
        });
      }
    }

    function reset() {
      stopTick();
      state.running = false;
      state.elapsedSec = 0;
      state.startMs = 0;
      renderClock();
      startBtn.disabled = false;
      startBtn.textContent = 'Start reading';
      doneBtn.disabled = true;
      report.hidden = true;
      report.innerHTML = '';
    }

    startBtn.addEventListener('click', function () {
      if (!state.running && state.elapsedSec > 0) {
        reset();
      }
      start();
    });
    doneBtn.addEventListener('click', finish);
    resetBtn.addEventListener('click', reset);
  }

  function boot() {
    var nodes = document.querySelectorAll('#reading-timer, [data-reading-timer]');
    for (var i = 0; i < nodes.length; i++) init(nodes[i]);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
