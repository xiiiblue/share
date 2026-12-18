(() => {
  const fields = ['plan', 'excluded', 'lit'].map(id => document.getElementById(id));
  const rate = document.getElementById('rate');
  const math = document.getElementById('math');
  function update() {
    const [plan, excluded, lit] = fields.map(el => el.valueAsNumber);
    const count = plan - excluded;
    let message = '';
    if (fields.some(el => !el.value || !el.validity.valid)) message = '请填写0到9999999之间的整数';
    else if (excluded > plan) message = '排除数不能大于计划数';
    else if (lit > count) message = '实亮数不能大于参与数';
    else if (count === 0) message = '参与数为零，无可比比例';
    rate.textContent = message ? '—' : (lit * 100 / count).toFixed(2) + '%';
    math.textContent = message || (lit + ' ÷ (' + plan + ' − ' + excluded + ') × 100%');
  }
  fields.forEach(el => el.addEventListener('input', update));
  document.querySelectorAll('[data-sample]').forEach(button => {
    button.addEventListener('click', () => {
      button.dataset.sample.split(',').forEach((value, i) => fields[i].value = value);
      update();
    });
  });
  let closed = [];
  window.addEventListener('beforeprint', () => {
    closed = [...document.querySelectorAll('details:not([open])')];
    closed.forEach(el => el.open = true);
  });
  window.addEventListener('afterprint', () => closed.forEach(el => el.open = false));
  update();
})();
