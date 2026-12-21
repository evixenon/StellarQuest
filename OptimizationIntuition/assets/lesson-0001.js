(() => {
  const track = document.getElementById('track-lab');
  const fit = document.getElementById('fit-lab');
  if (track) initTrack(track);
  if (fit) initFit(fit);
  initCueDiagrams();

  function initTrack(root) {
    root.innerHTML = `
      <div class="oi-problem">
        <p><strong>已知：</strong></p>
        <ul>
          <li>球在第 1 秒和第 2 秒的位置相距 <code>1 m</code></li>
          <li>球在第 2 秒和第 3 秒的位置相距 <code>1 m</code></li>
        </ul>
        <p><strong>问：</strong>能否区分球是一直向前走，还是折返了？</p>
      </div>
      <div class="oi-row">
        <button type="button" data-toggle aria-expanded="false">展开一维数轴对比</button>
      </div>
      <div class="oi-reveal" hidden>
        <div class="oi-row" role="group" aria-label="切换轨迹">
          <button type="button" data-step="1">前进 x=0→1→2</button>
          <button type="button" data-step="-1">折返 x=0→1→0</button>
          <button type="button" data-step="0">重合 x=0→1→1</button>
        </div>
        <div class="oi-panel">
          <div class="oi-detail">一维数轴读数 · 向右为正 →（单位 m）</div>
          <svg viewBox="0 0 400 146" aria-hidden="true"></svg>
          <div class="oi-data" aria-live="polite"></div>
        </div>
      </div>`;
    const toggle = root.querySelector('[data-toggle]');
    const reveal = root.querySelector('.oi-reveal');
    const modes = root.querySelectorAll('[data-step]');

    toggle.onclick = () => {
      const opening = reveal.hidden;
      reveal.hidden = !opening;
      toggle.setAttribute('aria-expanded', String(opening));
      toggle.textContent = opening ? '收起一维数轴对比' : '展开一维数轴对比';
    };

    function render(button) {
      select(modes, button);
      const step = Number(button.dataset.step);
      const signed = ['−1', '0', '+1'][step + 1];
      const frames = ['1s', '2s', ''];
      frames[1 + step] += step === 1 ? '3s' : ' / 3s';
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
        <span class="oi-detail">数轴位置 Position</span><b class="oi-detail">x = 0 → 1 → ${1 + step} m</b>
        <span>每秒间距 Distance</span><b>1 m ，${Math.abs(step)} m</b>
        <span class="oi-detail">沿轴位移 Displacement</span><b class="oi-detail"><span class="oi-gold">+1 m</span> ，<span class="oi-blue">${signed} m</span></b>
        ${step === 0 ? '<div class="oi-wide oi-detail">第 2 秒和第 3 秒的数轴读数相同（都是 x = 1 m），净位移为零。球可能一直停在 1 m，也可能从 1 m 滚到 2 m 再返回 1 m。仅凭这两次读数，无法判断中途是否运动。</div>' : ''}`;
    }
    for (const button of modes) button.onclick = () => render(button);
    render(modes[1]);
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
          <div>误差平方 · ‖v − tu‖² (m²)</div>
          <svg viewBox="0 0 380 210" role="img" aria-label="横轴为 t，纵轴为误差平方，圆点对应当前值">
            <path d="M40 20V175H350M40 45H340M40 120H340M40 170H340" stroke="var(--border)" fill="none"/>
            <text x="19" y="50">41</text><text x="19" y="125">26</text><text x="19" y="175">16</text>
            <text x="40" y="198">−0.4</text><text x="100" y="198">0</text>
            <text x="250" y="198">1</text><text x="340" y="198">1.6</text><text x="369" y="180">t</text>
            <path d="M40 45Q190 295 340 45" stroke="var(--accent)" stroke-width="3" fill="none"/>
            <path data-cross stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/>
            <circle data-loss class="oi-blue" r="7"/>
          </svg>
        </div>
      </div>
      <label for="oi-t">参数 Parameter · <b data-value></b>　← → 微调</label>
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
        <span>差向量 v − tu (m)</span><b class="oi-gold">(${(5 - px).toFixed(2)}, ${(-py).toFixed(2)})</b>
        <span>距离 (m)</span><b>${Math.sqrt(loss).toFixed(4)}</b>
        <span>误差平方 (m²)</span><b class="oi-gold">${loss.toFixed(4)}</b>`;
      get('.oi-note').textContent = best
        ? 't = 0.60 时，Q 与 P 重合，沿轨道的偏差为零。剩下的 4 m 垂直于轨道，沿轨移动无法消除它。最小误差平方为 16 m²。'
        : guide.checked
          ? `用勾股定理计算误差平方，4² + (5t − 3)² = 16 + ${extra.toFixed(4)} = ${loss.toFixed(4)} m²。试着让蓝点 Q 移到垂足 P，看看哪一项会消失。`
          : '';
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
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    for (const fig of document.querySelectorAll('.cue-fig[data-cue-id]')) {
      const id = fig.dataset.cueId;
      const steps = diagramSteps(fig, id);
      if (!steps.length) continue;
      const buttons = document.querySelectorAll(`[data-cue-target="${id}"][data-cue-step]`);
      const play = fig.querySelector('[data-cue-action="play-all"]');
      const reset = fig.querySelector('[data-cue-action="reset"]');
      const rays = fig.querySelector('[data-group="rays"]');
      let frame;
      let runId = 0;

      function select(step, playing) {
        for (const button of buttons) {
          button.setAttribute('aria-pressed', String(button.dataset.cueStep === step));
        }
        play?.setAttribute('aria-pressed', String(playing));
        rays?.classList.toggle('is-hidden', step !== 'ruler');
      }

      function showAll() {
        runId++;
        cancelAnimationFrame(frame);
        select(null, false);
        for (const step of steps) step.render(step.duration);
      }

      function start(index, continuous = false) {
        const currentRun = ++runId;
        cancelAnimationFrame(frame);
        if (continuous && reduced.matches) return showAll();
        // Keep completed constructions in place when jumping directly to a sentence.
        steps.forEach((step, i) => step.render(i < index ? step.duration : 0));
        const step = steps[index];
        select(step.name, continuous);
        if (reduced.matches) return step.render(step.duration);

        let begin = null;
        function tick(now) {
          if (currentRun !== runId) return;
          if (begin === null) begin = now;
          const elapsed = now - begin;
          step.render(elapsed);
          if (elapsed < step.duration) frame = requestAnimationFrame(tick);
          else if (continuous) {
            if (index + 1 < steps.length) start(index + 1, true);
            else showAll();
          }
        }
        frame = requestAnimationFrame(tick);
      }

      for (const button of buttons) {
        const index = steps.findIndex(step => step.name === button.dataset.cueStep);
        if (index < 0) continue;
        button.addEventListener('click', () => start(index));
        if (button.tagName !== 'BUTTON') button.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (!event.repeat) start(index);
          }
        });
      }
      play?.addEventListener('click', () => start(0, true));
      reset?.addEventListener('click', showAll);
      reduced.addEventListener('change', showAll);
      showAll();
    }
  }

  function diagramSteps(fig, id) {
    const steps = [];
    function group(name) {
      const root = fig.querySelector(`[data-group="${name}"]`);
      return {
        root,
        lines: root.querySelectorAll('line'),
        dots: root.querySelectorAll('circle'),
        labels: root.querySelectorAll('text'),
        angle: root.querySelector('path')
      };
    }

    let actions;
    function segment(name, duration) {
      const cues = [];
      actions = cues;
      steps.push({ name, duration, render: time => cues.forEach(run => run(time)) });
    }

    function cue(at, duration, elements, move) {
      let previous;
      actions.push(time => {
        const progress = time < at ? -1 : duration ? Math.min(1, (time - at) / duration) : 1;
        if (progress === previous) return;
        previous = progress;
        for (const el of elements) el.classList.toggle('is-hidden', progress <= 0);
        if (move && progress > 0) move(progress * progress * (3 - 2 * progress));
      });
    }

    function reveal(at, ...elements) {
      cue(at, 0, elements);
    }

    // Move the actual endpoint so dashed strokes and arrowheads follow the construction.
    function movePoint(el, keys, from, to, at, duration) {
      cue(at, duration, [el], progress => {
        keys.forEach((key, i) => el.setAttribute(key,
          progress === 1 ? to[i] : from[i] + (to[i] - from[i]) * progress));
      });
    }

    function draw(line, at, duration, reverse = false) {
      const from = reverse ? ['x2', 'y2'] : ['x1', 'y1'];
      const to = reverse ? ['x1', 'y1'] : ['x2', 'y2'];
      const coords = keys => keys.map(key => Number(line.getAttribute(key)));
      movePoint(line, to, coords(from), coords(to), at, duration);
    }

    if (id === 'vec-norm') {
      const shift = group('shift-panel');
      const [right, up, guideA, guideB] = shift.root.querySelectorAll('g.fade-part line');
      const arrow = shift.root.querySelector('.anim-shift');
      segment('shift', 5200);
      draw(guideA, 300, 1400);
      draw(guideB, 300, 1400);
      cue(300, 1400, [arrow], p => {
        if (p === 1) arrow.removeAttribute('transform');
        else arrow.setAttribute('transform', `translate(${37 * (1 - p)} ${-74 * (1 - p)})`);
      });
      reveal(1700, shift.dots[3], shift.labels[3]);
      draw(right, 2050, 700);
      reveal(2750, shift.labels[5]);
      draw(up, 3000, 850);
      reveal(3850, shift.labels[6], shift.angle);
      reveal(4200, shift.labels[7]);

      const norm = group('norm-panel');
      segment('norm', 4100);
      reveal(300, norm.labels[7]);
      for (const el of norm.root.querySelectorAll('[data-shrink-from]')) {
        const keys = el.localName === 'circle' ? ['cx', 'cy'] : ['x2', 'y2'];
        movePoint(el, keys, el.dataset.shrinkFrom.split(',').map(Number),
          el.dataset.shrinkTo.split(',').map(Number), 700, 1600);
      }
      for (const line of norm.root.querySelectorAll('g.fade-part line')) draw(line, 2450, 450);
      reveal(3000, norm.labels[3], norm.labels[4]);
    } else if (id === 'ruler') {
      const rays = group('rays');
      segment('ruler', 4600);
      reveal(250, rays.labels[0]);
      for (const ray of Array.from(rays.lines).slice(1)) draw(ray, 550, 1250);
      reveal(1850, rays.dots[0], rays.angle);
      draw(rays.lines[0], 2300, 1100);
      reveal(3450, rays.labels[1]);

      for (const name of ['horiz', 'vert']) {
        const { lines, dots, labels, angle } = group(name);
        const horizontal = name === 'horiz';
        segment(name, 5600);
        draw(lines[0], 250, 1100);
        if (horizontal) reveal(1350, dots[0], labels[0], labels[1]);
        else reveal(1350, labels[0]);
        draw(lines[1], 1750, 1000);
        reveal(2750, dots[horizontal ? 1 : 0]);
        reveal(3000, angle);
        draw(lines[2], 3500, 1000);
        reveal(4500, labels[2]);
        if (!horizontal) reveal(4850, labels[1]);
      }
    } else if (id === 'decomp') {
      const par = group('par');
      const perp = group('perp');
      segment('par', 3400);
      draw(par.lines[0], 350, 1600);
      reveal(1950, par.dots[1], par.labels[2]);
      reveal(2300, par.labels[1]);
      segment('perp', 3000);
      draw(perp.lines[0], 300, 1050);
      reveal(1350, perp.angle);
      reveal(1700, perp.labels[0]);
    } else if (id === 'closest') {
      const legs = group('legs');
      const hyp = group('hyp');
      segment('legs', 2350);
      draw(legs.lines[0], 100, 650, true);
      reveal(750, legs.dots[0], legs.labels[0], legs.labels[3]);
      draw(legs.lines[1], 950, 750);
      reveal(1700, legs.labels[4]);
      reveal(1850, legs.angle);
      segment('hyp', 1350);
      draw(hyp.lines[0], 100, 750);
      reveal(850, hyp.labels[0]);
    }
    return steps;
  }
})();
