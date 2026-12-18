(() => {
  const lab = document.querySelector('#ledger');
  const buttons = lab.querySelectorAll('button');
  const rows = lab.querySelector('tbody').rows;
  const A = [[0.8, 0.6], [-0.6, 0.8]];
  const fmt = n => String(Math.round(n * 10) / 10).replace('-', '−');
  const pair = numbers => `(${numbers.map(fmt).join(', ')})`;

  function render(selected) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', button === selected);
      button.classList.toggle('is-active', button === selected);
    }
    const [east, north] = selected.dataset.step.split(',').map(Number);
    const x = [2 + east, 4 + north];
    const products = A.map((row, i) => row.map((weight, j) => {
      const cell = rows[i].cells[j + 1];
      const value = weight * x[j];
      const input = x[j] < 0 ? `(${fmt(x[j])})` : fmt(x[j]);
      cell.textContent = `${fmt(weight)} × ${input}\n${fmt(value)}`;
      cell.classList.toggle('changed', Boolean(j === 0 ? east : north));
      return value;
    }));
    const y = products.map(([a, b]) => a + b);
    y.forEach((value, i) => { rows[i].cells[3].textContent = fmt(value); });
    const column = j => pair(products.map(row => row[j]));
    lab.querySelector('.lab-readout').textContent =
      `东的贡献 ${column(0)} + 北的贡献 ${column(1)} = ${pair(y)} cm。` +
      `相对原始读数，变化 ${pair([y[0] - 4, y[1] - 2])} cm。`;
  }

  buttons.forEach(button => button.addEventListener('click', () => render(button)));
  render(buttons[0]);
})();
