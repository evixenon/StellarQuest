(() => {
  const track = document.getElementById('track-lab');
  const fit = document.getElementById('fit-lab');
  if (track) initTrack(track);
  if (fit) initFit(fit);
  initCueDiagrams();

  function initTrack(root) {
    root.innerHTML = `
      <strong>先猜一猜 · Predict</strong>
      <div>只看相邻两次观测的位置间距，能区分一直前进和等步长折返吗？</div>
      <div class="oi-row" role="group" aria-label="预测能否区分">
        <button type="button" data-guess="yes">能区分</button>
        <button type="button" data-guess="no">不能区分</button>
      </div>
      <div class="oi-note" role="status">先看前进时的两步，再切换轨迹核对预测。</div>
      <div class="oi-row" role="group" aria-label="切换轨迹">
        <button type="button" data-step="1">前进 · Forward</button>
        <button type="button" data-step="-1">等步长折返 · Reverse</button>
        <button type="button" data-step="0">位置重合 · Same position</button>
      </div>
      <div class="oi-panel">
        <label><input type="checkbox"> 遮住轨迹，只看距离</label>
        <div class="oi-detail">帧编号 Frame · 向右为正 →</div>
        <svg viewBox="0 0 400 146" aria-hidden="true"></svg>
        <div class="oi-data" aria-live="polite"></div>
      </div>`;
    const guesses = root.querySelectorAll('[data-guess]');
    for (const button of guesses) {
      button.onclick = () => {
        select(guesses, button);
        const lead = button.dataset.guess === 'yes' ? '试着找一找差别。' : '你的预测和数据一致。';
        root.querySelector('.oi-note').textContent = lead +
          '前进和折返的两步距离都是 1、1。看第二步位移的正负，才能分清向右还是向左。';
      };
    }
    const modes = root.querySelectorAll('[data-step]');
    function render(button) {
      select(modes, button);
      const step = Number(button.dataset.step);
      const signed = ['−1', '0', '+1'][step + 1];
      const frames = ['F1', 'F2', ''];
      frames[1 + step] += step === 1 ? 'F3' : ' / F3';
      root.querySelector('svg').innerHTML = `
        <path d="M18 71H382l-7 -4m7 4l-7 4" stroke="var(--muted)" fill="none"/>
        <g class="oi-gold">
          <path d="M54 43H190" stroke="currentColor" stroke-width="3"/>
          <path d="M198 43l-12 -6v12Z"/>
          <text x="125" y="32">① +1</text>
        </g>
        <g class="oi-blue">
          ${step ? `<g transform="translate(200 100) scale(${step} 1)">
            <path d="M0 0H136" stroke="currentColor" stroke-width="3"/>
            <path d="M146 0l-12 -6v12Z"/></g>` : '<circle cx="200" cy="100" r="5"/>'}
          <text x="${200 + 73 * step}" y="123">② ${signed}</text>
        </g>
        ${frames.map((frame, i) => `<g transform="translate(${54 + 146 * i} 0)">
          <text y="18">${frame}</text>
          <path d="M0 24V108" stroke="var(--muted)" stroke-dasharray="2 5"/>
          <circle cy="71" r="6" fill="${frame ? 'var(--text)' : 'var(--border)'}"/>
          <text y="141">x=${i}</text></g>`).join('')}`;
      root.querySelector('.oi-data').innerHTML = `
        <span class="oi-detail">位置 Position</span><b class="oi-detail">0 → 1 → ${1 + step}</b>
        <span>帧间距离 Distance</span><b>1 ，${Math.abs(step)}</b>
        <span class="oi-detail">位移 Displacement</span><b class="oi-detail"><span class="oi-gold">+1</span> ，<span class="oi-blue">${signed}</span></b>
        ${step === 0 ? '<div class="oi-wide oi-detail">F2 和 F3 的位置相同，净位移为零。球可能一直停在 1，也可能从 1 到 2 再返回 1。仅凭这两帧，无法判断中途是否运动。</div>' : ''}`;
    }
    for (const button of modes) button.onclick = () => render(button);
    render(modes[0]);
  }

  function select(buttons, active) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === active));
  }

  function initFit(root) {
    root.innerHTML = `
      <strong>最近点 · Closest point</strong>
      <div>从 t = 0 出发，沿斜线向左下还是右上移动能缩短误差线？先猜，再拖动滑杆，试着找到曲线最低点。</div>
      <div class="oi-plots">
        <div class="oi-panel">
          <div>直线方向 Direction · u = (3, 4)</div>
          <svg viewBox="0 0 380 210" role="img" aria-label="预测点 Q 沿方向 (3, 4) 的斜线移动，误差箭头从预测点指向观测点 (5, 0)">
            <defs>
              <marker id="oi-error-tip" markerWidth="5" markerHeight="5" refX="5" refY="2.5" orient="auto">
                <path d="M0 0L5 2.5L0 5Z" fill="var(--accent)"/>
              </marker>
            </defs>
            <path d="M26 155H350M110 202V10" fill="none" stroke="var(--border)"/>
            <text x="83" y="149">O</text>
            <path d="M74 203L224 3" stroke="var(--muted)" stroke-width="2"/>
            <path d="M110 155L177.5 65l-11 6m11 -6l-3 12" fill="none" stroke="currentColor" stroke-width="2"/>
            <text x="158" y="56">u</text>
            <g data-guide class="oi-green">
              <path d="M150.5 101L222.5 155" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
              <path d="M156.5 93l8 6-6 8" stroke="currentColor" fill="none" stroke-width="2"/>
              <text x="128" y="90">P</text>
              <text x="196" y="120">4 m</text>
              <path data-base stroke="currentColor" stroke-width="4"/>
            </g>
            <path data-error stroke="var(--accent)" stroke-width="3" marker-end="url(#oi-error-tip)"/>
            <circle cx="222.5" cy="155" r="4"/>
            <text x="277" y="184">观测 v = (5, 0)</text>
            <circle class="oi-blue" data-point r="7"/>
          </svg>
          <div class="oi-blue">预测点 Q = tu = (3t, 4t)</div>
        </div>
        <div class="oi-panel">
          <div>误差平方 Squared error (m²)</div>
          <svg viewBox="0 0 380 210" role="img" aria-label="横轴为 t，纵轴为误差平方，圆点对应当前值">
            <path d="M40 20V175H350M40 45H340M40 120H340M40 170H340" stroke="var(--border)" fill="none"/>
            <text x="19" y="50">41</text><text x="19" y="125">26</text><text x="19" y="175">16</text>
            <text x="40" y="198">−0.4</text><text x="100" y="198">0</text>
            <text x="250" y="198">1</text><text x="340" y="198">1.6</text><text x="369" y="180">t</text>
            <path d="M40 45Q190 295 340 45" stroke="var(--accent)" stroke-width="3" fill="none"/>
            <path data-cross stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/>
            <circle data-loss class="oi-blue" r="7"/>
          </svg>
          <div class="oi-gold">误差平方 · ‖v − tu‖²</div>
        </div>
      </div>
      <label for="oi-t">系数 Scale · <b data-value></b>　← → 微调</label>
      <input id="oi-t" type="range" min="-0.4" max="1.6" step="0.01" value="0">
      <div class="oi-data" aria-live="polite"></div>
      <div class="oi-row">
        <label><input type="checkbox"> 勾股辅助线 · Pythagoras</label>
        <button type="button" data-best>查看最近点</button>
        <button type="button" data-reset>重置</button>
      </div>
      <div class="oi-guide" hidden>
        <div>沿尺读数（米） · 原点 O 为 0，垂足 P 为 3，蓝点 Q 为 5t。</div>
        <div class="oi-green" data-segment></div>
      </div>
      <div class="oi-note"></div>`;
    const get = selector => root.querySelector(selector);
    const slider = get('#oi-t');
    const guide = get('[type="checkbox"]');
    function render() {
      const t = Number(slider.value);
      const x = 100 + 150 * t;
      const px = 3 * t;
      const py = 4 * t;
      const sx = 110 + 22.5 * px;
      const sy = 155 - 22.5 * py;
      const loss = (5 - px) ** 2 + py ** 2;
      const gap = Math.abs(5 * t - 3);
      const extra = gap ** 2;
      const y = 170 - 5 * extra;
      const best = t === 0.6;
      get('[data-value]').textContent = `t = ${t.toFixed(2)}`;
      get('[data-point]').setAttribute('cx', sx);
      get('[data-point]').setAttribute('cy', sy);
      get('[data-error]').setAttribute('d', `M${sx} ${sy}L222.5 155`);
      get('[data-loss]').setAttribute('cx', x);
      get('[data-loss]').setAttribute('cy', y);
      get('[data-cross]').setAttribute('d', `M40 ${y}H${x}V175`);
      get('[data-guide]').style.display = guide.checked ? '' : 'none';
      get('.oi-guide').hidden = !guide.checked;
      get('[data-segment]').textContent = `绿色线段 PQ 的长度为 |${(5 * t).toFixed(2)} − 3| = ${gap.toFixed(2)} m。`;
      get('[data-base]').setAttribute('d', `M150.5 101L${sx} ${sy}`);
      get('.oi-data').innerHTML = `
        <span>预测点 Q (m)</span><b class="oi-blue">(${px.toFixed(2)}, ${py.toFixed(2)})</b>
        <span>残差 v − tu (m)</span><b class="oi-gold">(${(5 - px).toFixed(2)}, ${(-py).toFixed(2)})</b>
        <span>距离 (m)</span><b>${Math.sqrt(loss).toFixed(4)}</b>
        <span>误差平方 (m²)</span><b class="oi-gold">${loss.toFixed(4)}</b>`;
      get('.oi-note').textContent = best
        ? 't = 0.60 时，Q 与 P 重合，沿轨道的偏差为零。剩下的 4 m 垂直于轨道，沿轨移动无法消除它。最小误差平方为 16 m²。'
        : guide.checked
          ? `用勾股定理计算误差平方，4² + (5t − 3)² = 16 + ${extra.toFixed(4)} = ${loss.toFixed(4)} m²。试着让蓝点 Q 移到垂足 P，看看哪一项会消失。`
          : '观察蓝点：预测点移动时，金色误差线越短，曲线上的点就越低。';
    }
    slider.oninput = guide.onchange = render;
    get('[data-best]').onclick = () => {
      slider.value = '0.6';
      guide.checked = true;
      render();
    };
    get('[data-reset]').onclick = () => {
      slider.value = '0';
      guide.checked = false;
      render();
    };
    render();
  }

  function initCueDiagrams() {
    const configs = {
      'vec-norm': {
        order: ['shift', 'norm'],
        interval: 2300,
        steps: {
          all: { context: [], dim: [], hidden: [], draw: [] },
          shift: { context: [], dim: ['norm-panel'], hidden: [], draw: ['shift-panel'] },
          norm: { context: ['shift-panel'], dim: [], hidden: [], draw: ['norm-panel'] }
        }
      },
      ruler: {
        order: ['ruler', 'horiz', 'vert'],
        interval: 2200,
        steps: {
          all: { context: [], dim: [], hidden: ['rays'], draw: [] },
          ruler: { context: [], dim: ['horiz', 'vert'], hidden: [], draw: ['ruler', 'rays'] },
          horiz: { context: ['ruler'], dim: ['vec-v', 'vert'], hidden: ['rays'], draw: ['horiz'] },
          vert: { context: ['ruler', 'horiz'], dim: ['vec-v'], hidden: ['rays'], draw: ['vert'] }
        }
      },
      decomp: {
        order: ['par', 'perp'],
        interval: 2200,
        steps: {
          all: { context: [], dim: [], hidden: [], draw: [] },
          par: { context: ['rail', 'vec-v'], dim: ['perp'], hidden: [], draw: ['par'] },
          perp: { context: ['rail', 'vec-v', 'par'], dim: [], hidden: [], draw: ['perp'] }
        }
      },
      closest: {
        order: ['legs', 'hyp'],
        interval: 2200,
        steps: {
          all: { context: [], dim: [], hidden: [], draw: [] },
          legs: { context: ['rail'], dim: ['hyp'], hidden: [], draw: ['legs'] },
          hyp: { context: ['rail', 'legs'], dim: [], hidden: [], draw: ['hyp'] }
        }
      }
    };

    for (const fig of document.querySelectorAll('.cue-fig[data-cue-id]')) {
      const id = fig.dataset.cueId;
      const cfg = configs[id];
      const svg = fig.querySelector('svg');
      if (!cfg || !svg) continue;

      const stepBtns = Array.from(document.querySelectorAll(`[data-cue-target="${id}"][data-cue-step]`));
      const playAllBtn = fig.querySelector('[data-cue-action="play-all"]');
      const resetBtn = fig.querySelector('[data-cue-action="reset"]');
      const groups = new Map();
      for (const g of svg.querySelectorAll('[data-group]')) {
        groups.set(g.dataset.group, g);
      }

      let timers = [];
      let rafId = null;
      function clearTimers() {
        for (const tid of timers) clearTimeout(tid);
        timers = [];
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }

      function setShrinkPos(el, x, y) {
        if (el.tagName.toLowerCase() === 'circle') {
          el.setAttribute('cx', String(x));
          el.setAttribute('cy', String(y));
        } else {
          el.setAttribute('x2', String(x));
          el.setAttribute('y2', String(y));
        }
      }

      function resetShrinkTargets() {
        for (const el of svg.querySelectorAll('[data-shrink-from][data-shrink-to]')) {
          const [tx, ty] = el.dataset.shrinkTo.split(',').map(Number);
          setShrinkPos(el, tx, ty);
        }
      }

      function applyState(step, animate) {
        const stateCfg = cfg.steps[step] || cfg.steps.all;
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        resetShrinkTargets();

        for (const btn of stepBtns) {
          btn.setAttribute('aria-pressed', String(btn.dataset.cueStep === step));
        }

        for (const [name, g] of groups.entries()) {
          g.classList.remove('is-dim', 'is-context', 'is-hidden');
          if (stateCfg.hidden.includes(name)) g.classList.add('is-hidden');
          else if (stateCfg.dim.includes(name)) g.classList.add('is-dim');
          else if (stateCfg.context.includes(name)) g.classList.add('is-context');

          for (const el of g.querySelectorAll('.draw-line, .fade-part, .anim-shift')) {
            el.classList.remove('is-drawing');
          }
        }

        if (!animate || !stateCfg.draw.length) return;

        const shrinkItems = [];
        for (const name of stateCfg.draw) {
          const g = groups.get(name);
          if (!g) continue;
          for (const el of g.querySelectorAll('.draw-line')) {
            const len = typeof el.getTotalLength === 'function' ? Math.ceil(el.getTotalLength()) : 220;
            el.style.setProperty('--dash-len', String(len));
          }
          for (const el of g.querySelectorAll('[data-shrink-from][data-shrink-to]')) {
            const [fx, fy] = el.dataset.shrinkFrom.split(',').map(Number);
            const [tx, ty] = el.dataset.shrinkTo.split(',').map(Number);
            shrinkItems.push({ el, fx, fy, tx, ty });
          }
        }

        void fig.offsetWidth;

        for (const name of stateCfg.draw) {
          const g = groups.get(name);
          if (!g) continue;
          for (const el of g.querySelectorAll('.draw-line, .fade-part, .anim-shift')) {
            el.classList.add('is-drawing');
          }
        }

        const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (shrinkItems.length && !reducedMotion) {
          const duration = 850;
          const startTime = performance.now();
          for (const item of shrinkItems) {
            setShrinkPos(item.el, item.fx, item.fy);
          }
          const tick = (now) => {
            const raw = Math.min(1, (now - startTime) / duration);
            const ease = 1 - (1 - raw) ** 3;
            for (const item of shrinkItems) {
              const x = item.fx + (item.tx - item.fx) * ease;
              const y = item.fy + (item.ty - item.fy) * ease;
              setShrinkPos(item.el, x.toFixed(2), y.toFixed(2));
            }
            if (raw < 1) {
              rafId = requestAnimationFrame(tick);
            } else {
              rafId = null;
            }
          };
          rafId = requestAnimationFrame(tick);
        }
      }

      function triggerStep(step) {
        clearTimers();
        if (playAllBtn) playAllBtn.setAttribute('aria-pressed', 'false');
        applyState(step, true);
      }

      for (const btn of stepBtns) {
        btn.addEventListener('click', () => triggerStep(btn.dataset.cueStep));
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerStep(btn.dataset.cueStep);
          }
        });
      }

      if (playAllBtn) {
        playAllBtn.addEventListener('click', () => {
          clearTimers();
          playAllBtn.setAttribute('aria-pressed', 'true');
          cfg.order.forEach((step, idx) => {
            if (idx === 0) applyState(step, true);
            else timers.push(setTimeout(() => applyState(step, true), idx * cfg.interval));
          });
          timers.push(setTimeout(() => {
            playAllBtn.setAttribute('aria-pressed', 'false');
            applyState('all', false);
          }, cfg.order.length * cfg.interval + 200));
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          clearTimers();
          if (playAllBtn) playAllBtn.setAttribute('aria-pressed', 'false');
          applyState('all', false);
        });
      }

      applyState('all', false);
    }
  }
})();
