'use strict';
(() => {
  const source = [
      'ПС-1,Север,94,0',
      'ПС-2,Юг,61,0',
      'ПС-3,Север,94,0',
      'ПС-4,Юг,97,0',
      'ПС-5,Север,54,0',
    ],
    network = false,
    unit = network ? ' мс' : '%',
    threshold = network ? 40 : 80;
  // В учебном наборе в полях нет запятых и переносов.
  function parse(lines) {
    return lines.map((line) => {
      const [id, group, value, loss] = line.split(',');
      return { id, group, value: Number(value), loss: Number(loss) };
    });
  }
  const records = parse(source);
  const alarm = (x) => x.value > threshold && (!network || x.loss > 1);
  const byValue = (a, b) => b.value - a.value,
    byLoss = (a, b) => b.loss - a.loss,
    byGroup = (a, b) => a.group.localeCompare(b.group, 'ru');
  function render(data) {
    const result = document.querySelector('.result'),
      body = document.querySelector('tbody');
    body.replaceChildren();
    result.textContent = '';
    function report(key, value) {
      result.textContent += key + ' — ' + value + '\n';
      console.log(key, value);
    }
    if (
      data.some((row) => !row.id || !row.group) ||
      !data.every(
        (row) =>
          Number.isFinite(row.value) &&
          row.value >= 0 &&
          (network || row.value <= 100) &&
          Number.isFinite(row.loss) &&
          row.loss >= 0 &&
          row.loss <= 100,
      )
    ) {
      report('Ошибка', 'некорректная запись');
      return;
    }
    const csv = data.map((x) => [x.id, x.group, x.value, x.loss].join(',')).join('\n');
    document.querySelector('pre').textContent = csv || 'Нет строк';
    const rows = csv ? parse(csv.split('\n')) : [];
    const sum = rows.reduce((s, x) => s + x.value, 0),
      max = rows.reduce((m, x) => Math.max(m, x.value), 0);
    const metrics = document.querySelector('#metrics');
    metrics.replaceChildren();
    for (const [key, value] of [
      ['Сумма', sum + unit],
      ['Среднее', rows.length ? (sum / rows.length).toFixed(2) + unit : '—'],
      ['Максимум', rows.length ? max + unit : '—'],
    ]) {
      const card = document.createElement('div');
      card.className = 'card';
      card.textContent = key;
      const b = document.createElement('div');
      b.className = 'card__value';
      b.textContent = value;
      card.append(b);
      metrics.append(card);
    }
    // При равенстве двух полей сохраняется исходный порядок.
    rows
      .slice()
      .sort((a, b) => byValue(a, b) || (network ? byLoss : byGroup)(a, b))
      .forEach((x) => {
        const tr = body.insertRow();
        for (const cell of [
          x.id,
          x.group,
          x.value,
          network ? x.loss : alarm(x) ? 'Перегрузка' : 'Норма',
        ])
          tr.insertCell().textContent = cell;
      });
    report(
      'Значения',
      rows
        .map((x) => x.value)
        .sort((a, b) => a - b)
        .join(', ') || 'Нет данных',
    );
    report(
      'Имена',
      rows
        .map((x) => x.id)
        .sort((a, b) => a.localeCompare(b, 'ru'))
        .join(' · ') || '—',
    );
    report(
      'Первое превышение в исходном порядке',
      (rows.find(alarm)?.id || 'нет') + ' (индекс ' + rows.findIndex(alarm) + ')',
    );
    report(
      'Сумма по превышениям',
      rows.filter(alarm).reduce((s, x) => s + x.value, 0) + unit,
    );
    const groups = rows.reduce((acc, x) => {
      const group = (acc[x.group] ??= {});
      const status = alarm(x) ? 'Риск' : 'Норма';
      (group[status] ??= []).push(x.id);
      return acc;
    }, {});
    for (const [key, g] of Object.entries(groups))
      for (const [state, ids] of Object.entries(g))
        report(key + ' / ' + state, ids.join(', '));
    report(
      'Стабильная сортировка по значению',
      rows
        .slice()
        .sort(byValue)
        .map((x) => x.id)
        .join(', ') || '—',
    );
    // Проверка числа обращений к колбэку до первого совпадения.
    const sample = Array.from({ length: 10000 }, (_, i) => i);
    let a = 0,
      b = 0;
    sample.some((x) => {
      a++;
      return x === 2;
    });
    sample.every((x) => {
      b++;
      return x < 5;
    });
    report('Проверено из 10 000', 'some — ' + a + ', every — ' + b);
  }
  document.querySelector('#single').onclick = () => render(records.slice(0, 1));
  document.querySelector('#empty').onclick = () => render([]);
  document.querySelector('#full').onclick = () => render(records);
  render(records);
})();
