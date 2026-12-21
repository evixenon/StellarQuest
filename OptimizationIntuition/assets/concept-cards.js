(() => {
  'use strict';

  const STORAGE_KEY = 'stellarquest:oi:concept-hover';
  const CONCEPTS = {
    displacement: {
      title: '位移向量',
      en: 'Displacement vector',
      definition: '<code>d = B − A</code>，同一参考系下两点之差，对整体平移不变。',
      intuition: '不管从球场哪头出发，只要一步都是“向右 3 米、向上 4 米”，走法就完全相同。',
      boundary: '必须终点减起点（带方向）；两帧必须在同一坐标系里相减。'
    },
    norm: {
      title: '欧氏模长',
      en: 'Euclidean norm',
      definition: '<code>‖d‖ = √(d<sub>x</sub>² + d<sub>y</sub>²)</code>（三维加 <code>d<sub>z</sub>²</code>），向量的欧氏长度。',
      boundary: '恒 ≥ 0，单位与原向量相同；模长为 0 时没有方向。'
    },
    'unit-vector': {
      title: '单位向量',
      en: 'Unit vector',
      target: '#def-unit-vector',
      definition: '<code>d̂ = d / ‖d‖</code>，模长为 <code>1</code> 的无单位方向向量；将非零向量除以自身模长即可得到与其同向的单位向量。',
      boundary: '仅对非零向量可算（不能除以 0），消去物理单位。'
    },
    'dot-product': {
      title: '点积',
      en: 'Dot product',
      target: '#def-dot-product',
      definition: '<code>v · u = v<sub>x</sub>u<sub>x</sub> + v<sub>y</sub>u<sub>y</sub> = ‖v‖‖u‖cos θ</code>，两个同维实向量对应分量相乘再相加得到的标量（三维再加 <code>v<sub>z</sub>u<sub>z</sub></code>）。',
      intuition: '斜着拉箱子做功 <code>W = F · d</code>：拉力方向越顺、拉得越远，做功越多。',
      boundary: '同时包含两边长度；只有参考向量是单位向量时才等于标量投影。'
    },
    'scalar-projection': {
      title: '标量投影',
      en: 'Scalar projection',
      target: '#def-scalar-proj',
      definition: '<code>s = v · û = (v · u) / ‖u‖</code>，向量 <code>v</code> 在非零参考方向 <code>u</code> 上的带符号投影长度（沿 <code>+û</code> 为正，沿 <code>−û</code> 为负）。',
      boundary: '参考向量未归一化时会多乘 <code>‖u‖</code>；<code>s &lt; 0</code> 只表示钝角，未必完全反向。'
    },
    'cosine-similarity': {
      title: '余弦相似度',
      en: 'Cosine similarity',
      target: '#def-cosine',
      definition: '<code>v̂ · û = cos θ ∈ [−1, 1]</code>，两个非零向量归一化后的点积，等于两向量夹角的余弦值，与各自长度无关。',
      boundary: '<code>+1</code> 同向、<code>0</code> 垂直、<code>−1</code> 完全反向；零向量无夹角。'
    },
    orthogonality: {
      title: '正交',
      en: 'Orthogonality',
      target: '#def-orthogonal',
      definition: '若同维向量 <code>v, u</code> 满足点积 <code>v · u = 0</code>，则称它们正交（记作 <code>v ⊥ u</code>）。当两向量均非零时，等价于夹角为 <code>90°</code>（彼此沿对方方向无投影分量）。',
      boundary: '零向量与任意向量点积都为 <code>0</code>，但零向量无夹角。'
    },
    'vector-projection': {
      title: '向量投影',
      en: 'Vector projection',
      target: '#def-vector-proj',
      definition: '<code>v<sub>∥</sub> = s û</code>，带方向的标量投影：将标量投影 <code>s</code> 乘回单位方向 <code>û</code>，得到沿参考方向的分量向量。',
      boundary: '参考向量未归一化时，必须先单位化得 <code>û = u / ‖u‖</code>（<code>u ≠ 0</code>），否则投影长度会按 <code>‖u‖²</code> 失真（放大或缩小）。'
    },
    'orthogonal-decomp': {
      title: '正交分解',
      en: 'Orthogonal decomposition',
      target: '#def-decomp',
      definition: '将任意向量 <code>v</code> 相对非零参考方向 <code>u</code> 唯一拆分为平行分量 <code>v<sub>∥</sub></code> 与正交分量 <code>v<sub>⊥</sub> = v − v<sub>∥</sub></code> 之和，满足 <code>v<sub>⊥</sub> · u = 0</code>。',
      boundary: '满足勾股关系 <code>‖v‖² = s² + ‖v<sub>⊥</sub>‖²</code>；<code>s &lt; 0</code> 时 <code>v<sub>∥</sub></code> 指向 <code>−û</code>。'
    },
    residual: {
      title: '残差',
      en: 'Residual',
      target: '#def-residual',
      definition: '<code>r(t) = v − tu</code>，在模型 <code>Q = tu</code> 下实际观测向量 <code>v</code> 与模型预测值 <code>tu</code> 之差。',
      boundary: '既包含测量噪声，也包含模型本身的偏差；改写为预测减观测时残差反向但平方误差不变。'
    },
    'least-squares': {
      title: '最小二乘',
      en: 'Least squares',
      target: '#def-least-squares',
      definition: '选取参数 <code>t* = arg min<sub>t</sub> ‖r(t)‖²</code> 使平方误差最小的估计方法；过原点无限直线（<code>u ≠ 0</code>）上最优解唯一且等于 <code>(v · u) / (u · u)</code>。',
      boundary: '仅对整条无限直线且 <code>u ≠ 0</code> 保证残差与 <code>u</code> 垂直；射线或线段截断在端点时未必垂直。'
    },
    pythagoras: {
      title: '勾股定理',
      en: 'Pythagorean theorem',
      definition: '直角三角形中，斜边长为两直角边平方和的平方根：<code>c = √(a² + b²)</code>；三维先算水平面对角线再与高度 <code>z</code> 合成，得 <code>√(x² + y² + z²)</code>。'
    },
    cosine: {
      title: '余弦',
      en: 'Cosine (cos θ)',
      definition: '直角三角形中，锐角 <code>θ</code> 的<strong>邻边 / 斜边</strong>；钝角定义为 <code>cos θ = −cos(180° − θ) &lt; 0</code>（<code>180°</code> 时为 <code>−1</code>）。'
    },
    parameter: {
      title: '参数 / 自由度',
      en: 'Parameter · Degree of freedom',
      definition: '直线模型 <code>Q = tu</code> 中唯一可调的无单位数 <code>t</code>。'
    }
  };

  function loadHoverEnabled() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) !== 'off';
    } catch {
      return true;
    }
  }

  function saveHoverEnabled(enabled) {
    try {
      window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
    } catch {}
  }

  function sectionLabel(el) {
    const sec = el ? el.closest('section') : null;
    const h2 = sec ? sec.querySelector('h2') : null;
    if (!h2) return '上一位置';
    const text = h2.textContent.trim();
    const match = text.match(/^(\d{2})/);
    return match ? `${match[1]} 节` : text.split('·')[0].trim();
  }

  function currentSectionLabel() {
    const sections = Array.from(document.querySelectorAll('main section'));
    const probe = window.innerHeight * 0.32;
    let best = sections[0];
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= probe) best = sec;
    }
    return sectionLabel(best);
  }

  function buildBacklinks() {
    const map = {};
    for (const link of document.querySelectorAll('.concept-link[data-concept]')) {
      const id = link.dataset.concept;
      const data = CONCEPTS[id];
      if (!data || !data.target) continue;
      const sec = link.closest('section');
      const h2 = sec ? sec.querySelector('h2') : null;
      if (!id || !sec || !h2) continue;
      const label = sectionLabel(sec);
      map[id] = map[id] || [];
      if (!map[id].some(item => item.label === label)) {
        map[id].push({ label, target: h2.id ? `#${h2.id}` : null, el: sec });
      }
    }
    return map;
  }

  function init() {
    const links = Array.from(document.querySelectorAll('.concept-link[data-concept]'));
    if (!links.length) return;

    let hoverEnabled = loadHoverEnabled();
    const jumpStack = [];
    const backlinks = buildBacklinks();
    let openTimer = null;
    let closeTimer = null;
    let activeAnchor = null;

    const popover = document.createElement('div');
    popover.className = 'concept-popover';
    popover.setAttribute('role', 'dialog');
    popover.setAttribute('aria-label', '概念卡');
    popover.hidden = true;
    document.body.appendChild(popover);

    const dock = document.createElement('div');
    dock.className = 'concept-dock';
    dock.innerHTML = `
      <div class="concept-return-group" hidden>
        <button type="button" class="concept-return-btn"></button>
        <button type="button" class="concept-return-clear" aria-label="清除返回记录">×</button>
      </div>
      <button type="button" class="concept-toggle-btn"></button>`;
    document.body.appendChild(dock);

    const returnGroup = dock.querySelector('.concept-return-group');
    const returnBtn = dock.querySelector('.concept-return-btn');
    const returnClear = dock.querySelector('.concept-return-clear');
    const toggleBtn = dock.querySelector('.concept-toggle-btn');

    function syncToggle() {
      toggleBtn.setAttribute('aria-pressed', String(hoverEnabled));
      toggleBtn.textContent = hoverEnabled ? '概念卡：开' : '概念卡：关';
    }

    function syncReturn() {
      if (!jumpStack.length) {
        returnGroup.hidden = true;
        return;
      }
      const top = jumpStack[jumpStack.length - 1];
      const depth = jumpStack.length > 1 ? ` (${jumpStack.length})` : '';
      returnBtn.textContent = `← 返回 ${top.label}${depth}`;
      returnGroup.hidden = false;
    }

    function hidePopover() {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      popover.hidden = true;
      activeAnchor = null;
    }

    function pulseTarget(el) {
      el.classList.remove('is-jump-target');
      void el.offsetWidth;
      el.classList.add('is-jump-target');
    }

    function jumpTo(targetEl, fromEl) {
      if (!targetEl) return;
      const fromLabel = fromEl ? sectionLabel(fromEl) : currentSectionLabel();
      jumpStack.push({ y: window.scrollY, label: fromLabel });
      syncReturn();
      hidePopover();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      pulseTarget(targetEl);
    }

    function positionPopover(anchor) {
      const rect = anchor.getBoundingClientRect();
      const popRect = popover.getBoundingClientRect();
      const gap = 8;
      let top = rect.bottom + gap;
      if (top + popRect.height > window.innerHeight - 12 && rect.top - gap - popRect.height > 12) {
        top = rect.top - gap - popRect.height;
      }
      let left = rect.left;
      if (left + popRect.width > window.innerWidth - 12) {
        left = window.innerWidth - popRect.width - 12;
      }
      left = Math.max(12, left);
      popover.style.top = `${Math.round(top)}px`;
      popover.style.left = `${Math.round(left)}px`;
    }

    function showPopover(anchor) {
      const id = anchor.dataset.concept;
      const data = CONCEPTS[id];
      if (!data) return;
      activeAnchor = anchor;

      const jumpBtn = data.target
        ? '<button type="button" class="concept-popover__jump">跳到定义 ↗</button>'
        : '';

      const rows = [`<div class="concept-popover__row"><dt>定义</dt><dd>${data.definition}</dd></div>`];
      if (data.intuition) rows.push(`<div class="concept-popover__row"><dt>直觉</dt><dd>${data.intuition}</dd></div>`);
      if (data.boundary) rows.push(`<div class="concept-popover__row"><dt>边界</dt><dd>${data.boundary}</dd></div>`);

      const refs = data.target ? (backlinks[id] || []) : [];
      const refHtml = refs.length
        ? `<div class="concept-popover__refs"><span>本课引用：</span>${refs
            .map((r, i) => `<button type="button" class="concept-ref-chip" data-ref-idx="${i}">${r.label}</button>`)
            .join('')}</div>`
        : '';

      popover.innerHTML = `
        <div class="concept-popover__head">
          <div class="concept-popover__title">${data.title}<span class="concept-popover__en">${data.en}</span></div>
          ${jumpBtn}
        </div>
        <dl class="concept-popover__dl">${rows.join('')}</dl>
        ${refHtml}`;

      const jumpEl = popover.querySelector('.concept-popover__jump');
      if (jumpEl) {
        jumpEl.onclick = () => jumpTo(document.querySelector(data.target), anchor);
      }
      for (const chip of popover.querySelectorAll('.concept-ref-chip')) {
        chip.onclick = () => {
          const ref = refs[Number(chip.dataset.refIdx)];
          const dest = ref.target ? document.querySelector(ref.target) : ref.el;
          jumpTo(dest, anchor);
        };
      }
      popover.hidden = false;
      positionPopover(anchor);
    }

    function activate(link) {
      const data = CONCEPTS[link.dataset.concept];
      if (!data) return;
      if (data.target) {
        jumpTo(document.querySelector(data.target), link);
      } else if (!popover.hidden && activeAnchor === link) {
        hidePopover();
      } else {
        showPopover(link);
      }
    }

    function scheduleClose() {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      closeTimer = setTimeout(hidePopover, 180);
    }

    for (const link of links) {
      link.addEventListener('pointerenter', () => {
        if (!hoverEnabled) return;
        clearTimeout(closeTimer);
        clearTimeout(openTimer);
        openTimer = setTimeout(() => showPopover(link), 220);
      });
      link.addEventListener('pointerleave', scheduleClose);
      link.addEventListener('click', event => {
        event.preventDefault();
        activate(link);
      });
      if (link.tagName !== 'A' && link.tagName !== 'BUTTON') {
        link.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            activate(link);
          }
        });
      }
    }

    popover.addEventListener('pointerenter', () => clearTimeout(closeTimer));
    popover.addEventListener('pointerleave', scheduleClose);

    toggleBtn.addEventListener('click', () => {
      hoverEnabled = !hoverEnabled;
      saveHoverEnabled(hoverEnabled);
      syncToggle();
      if (!hoverEnabled) hidePopover();
    });

    returnBtn.addEventListener('click', () => {
      if (!jumpStack.length) return;
      const last = jumpStack.pop();
      syncReturn();
      window.scrollTo({ top: last.y, behavior: 'smooth' });
    });

    returnClear.addEventListener('click', () => {
      jumpStack.length = 0;
      syncReturn();
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !popover.hidden) hidePopover();
    });

    window.addEventListener('scroll', () => {
      if (!popover.hidden && activeAnchor) hidePopover();
    }, { passive: true });

    syncToggle();
    syncReturn();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
