(() => {
  const track = document.getElementById('track-lab');
  const fit = document.getElementById('fit-lab');
  if (track) initTrack(track);
  if (fit) initFit(fit);

  function initTrack(root) {
    root.innerHTML = `
      <strong>先猜一猜 · Predict</strong>
      <div>只看每一步走了多远，能区分一直前进和等步长折返吗？</div>
      <div class="oi-row" role="group" aria-label="预测能否区分">
        <button type="button" data-guess="yes">能区分</button>
        <button type="button" data-guess="no">不能区分</button>
      </div>
      <div class="oi-note" role="status">先看前进时的两步，再切换轨迹核对预测。</div>
      <div class="oi-row" role="group" aria-label="切换轨迹">
        <button type="button" data-step="1">前进 · Forward</button>
        <button type="button" data-step="-1">等步长折返 · Reverse</button>
        <button type="button" data-step="0">停顿 · Pause</button>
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
        <span>每步距离 Distance</span><b>1 ，${Math.abs(step)}</b>
        <span class="oi-detail">位移 Displacement</span><b class="oi-detail"><span class="oi-gold">+1</span> ，<span class="oi-blue">${signed}</span></b>
        ${step === 0 ? '<div class="oi-wide oi-detail">F2 和 F3 重合。第二步没动，位移为零，没有运动方向。</div>' : ''}`;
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
          <svg viewBox="0 0 380 210" role="img" aria-label="预测点沿方向 (3, 4) 的斜线移动，误差箭头从预测点指向观测点 (5, 0)">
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
              <path data-base stroke="currentColor" stroke-width="4"/>
            </g>
            <path data-error stroke="var(--accent)" stroke-width="3" marker-end="url(#oi-error-tip)"/>
            <circle cx="222.5" cy="155" r="4"/>
            <text x="277" y="184">观测 v = (5, 0)</text>
            <circle class="oi-blue" data-point r="7"/>
          </svg>
          <div class="oi-blue">预测 Prediction · tu = (3t, 4t)</div>
        </div>
        <div class="oi-panel">
          <div>误差平方 Squared error</div>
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
      const extra = loss - 16;
      const y = 170 - 5 * extra;
      const best = t === 0.6;
      get('[data-value]').textContent = `t = ${t.toFixed(2)}`;
      get('[data-point]').setAttribute('cx', sx);
      get('[data-point]').setAttribute('cy', sy);
      get('[data-error]').setAttribute('d', `M${sx} ${sy}L222.5 155`);
      get('[data-loss]').setAttribute('cx', x);
      get('[data-loss]').setAttribute('cy', y);
      get('[data-cross]').setAttribute('d', `M40 ${y}H${x}V175`);
      get('[data-guide]').style.display = guide.checked || best ? '' : 'none';
      get('[data-base]').setAttribute('d', `M150.5 101L${sx} ${sy}`);
      get('.oi-data').innerHTML = `
        <span>预测点 tu</span><b class="oi-blue">(${px.toFixed(2)}, ${py.toFixed(2)})</b>
        <span>误差 Error · v − tu</span><b class="oi-gold">(${(5 - px).toFixed(2)}, ${(-py).toFixed(2)})</b>
        <span>误差长度 ‖v − tu‖</span><b>${Math.sqrt(loss).toFixed(4)}</b>
        <span>误差平方 ‖v − tu‖²</span><b class="oi-gold">${loss.toFixed(4)}</b>`;
      get('.oi-note').textContent = best
        ? '找到最低点！t = 0.60 时，误差线与直线正交（Orthogonal）。垂足是 (1.8, 2.4)，误差 (3.2, −2.4) 的长度为 4，误差平方最小值为 16。'
        : guide.checked
          ? `勾股定理：误差平方 = 4² + (5t − 3)² = 16 + ${extra.toFixed(4)}。观测点到斜线的垂直距离固定为 4。试着让预测点沿斜线移到垂足，让绿色实线缩到零。`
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
})();
