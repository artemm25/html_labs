# Лабораторная работа № 9. Продвинутые методы массивов. reduce, sort, some, every

СКФУ · Институт перспективной инженерии  
Департамент цифровых, робототехнических систем и электроники  
Дисциплина «Информационные технологии и программирование»  
Мирзаханян Артем Геннадьевич · ПИЖ-б-о-26-2  
Проверила к.п.н., доцент Альбекова З. М.  
Ставрополь, 2026 · Вариант 6 · три уровня

https://github.com/artemm25/html_labs/tree/main/lab9_inf

## Цель работы

Освоить продвинутые методы обработки массивов в JavaScript: reduce (вычисление суммы, поиск максимума, группировка данных), sort (сортировка чисел, строк и объектов), методы проверки условий some, every, find, findIndex, а также преобразование массива в строку и обратно (join, split). Научиться применять эти методы для обработки телеметрии, журналов событий и данных датчиков в интерфейсах операторов РЭС. Закрепить навыки оформления JavaScript-кода в соответствии со стилевыми стандартами и работы с Git в удалённых репозиториях (GitVerse, GitFlic или аналогах).

## Задания варианта 6

1. [Загрузка CPU](level1/index.html) — Для четырёх ядер обработаны значения 32, 91, 46 и 55%. Сумма равна 224 процентным пунктам, среднее 56%, максимум 91%. Первая перегрузка соответствует CPU-2.
2. [Качество связи](level2/index.html) — Узлы сгруппированы по типу связи. При равной задержке 45 мс запись N-03 с потерями 4% предшествует N-01 с потерями 2%. В наборе из 10 000 значений some выполнил три сравнения, every шесть.
3. [Нагрузка подстанций](level3/index.html) — Подстанции группируются по району, затем по состоянию. После преобразования в CSV числовые поля восстановлены. При одинаковой нагрузке 94% ПС-1 остаётся перед ПС-3. Кнопки переключают полный, пустой и одноэлементный наборы.

## Теоретические сведения

Метод reduce связывает строки с общим накопителем. Для сумм исходным значением служит ноль, для группировки объект. Перед сортировкой создаётся поверхностная копия, чтобы сохранить порядок первичного поиска. Методы some и every прекращают просмотр, когда окончательный ответ уже известен. В CSV числовые поля становятся строками, поэтому при чтении требуется явное преобразование.

## Ход выполнения

[Начальная страница](index.html) открывает все задания. В каждом каталоге level1, level2 или level3 находится index.html и внешняя таблица css/style.css.

### 3.1. Базовый уровень. Загрузка CPU

Для четырёх ядер обработаны значения 32, 91, 46 и 55%. Сумма равна 224 процентным пунктам, среднее 56%, максимум 91%. Первая перегрузка соответствует CPU-2.

[level1/js/script.js](level1/js/script.js)

~~~js
'use strict';
(() => {
  const source = [
      'CPU-1,Ядра,32,0',
      'CPU-2,Ядра,91,0',
      'CPU-3,Ядра,46,0',
      'CPU-4,Ядра,55,0',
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
~~~

### 3.2. Средний уровень. Качество связи

Узлы сгруппированы по типу связи. При равной задержке 45 мс запись N-03 с потерями 4% предшествует N-01 с потерями 2%. В наборе из 10 000 значений some выполнил три сравнения, every шесть.

Файл [level2/css/style.css](level2/css/style.css) совпадает с level1/css/style.css.

[level2/js/script.js](level2/js/script.js)

~~~js
'use strict';
(() => {
  const source = [
      'N-01,Оптика,45,2',
      'N-02,Радио,80,5',
      'N-03,Оптика,45,4',
      'N-04,Радио,21,0',
    ],
    network = true,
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
~~~

### 3.3. Продвинутый уровень. Нагрузка подстанций

Подстанции группируются по району, затем по состоянию. После преобразования в CSV числовые поля восстановлены. При одинаковой нагрузке 94% ПС-1 остаётся перед ПС-3. Кнопки переключают полный, пустой и одноэлементный наборы.

Файл [level3/css/style.css](level3/css/style.css) совпадает с level1/css/style.css.

[level3/js/script.js](level3/js/script.js)

~~~js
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
~~~

## Реализация и проверка

Проверка Nu HTML Checker не выявила ошибок разметки. Страницы проверены в Microsoft Edge.

Метод|Задача|Результат
---|---|---
reduce|Сумма и максимум CPU|224 и 91
sort|Сравнение чисел и строк|32, 46, 55, 91
some|Найти x = 2 среди 0…9999|3 вызова
every|Проверить x < 5|6 вызовов
find|Первое превышение 80%|CPU-2
findIndex|Позиция с нуля|1
join|Записать поля|CPU-1,Ядра,32,0
split|Восстановить строку|4 поля

## Скриншоты

**Загрузка CPU · Одна запись**

![Загрузка CPU · Одна запись](report/screenshots/task-1-level-single.png)

**Загрузка CPU**

![Загрузка CPU](report/screenshots/task-1-level.png)

**Качество связи · Одна запись**

![Качество связи · Одна запись](report/screenshots/task-2-level-single.png)

**Качество связи**

![Качество связи](report/screenshots/task-2-level.png)

**Нагрузка подстанций · Одна запись**

![Нагрузка подстанций · Одна запись](report/screenshots/task-3-level-single.png)

**Нагрузка подстанций**

![Нагрузка подстанций](report/screenshots/task-3-level.png)

## Вывод

Сортировка копии сохраняет исходный порядок для поиска. Для пустого массива среднее и максимум заменены прочерками. Простое разбиение CSV подходит для используемых полей без встроенных запятых.

## Ответы на контрольные вопросы

**1. Опишите сигнатуру метода reduce. Зачем нужно начальное значение аккумулятора?**

reduce(callback, initialValue) передаёт накопитель, элемент, индекс и массив. Начальное значение определяет тип результата и позволяет обработать пустой вход.

**2. Как с помощью reduce найти максимальное значение в массиве? Приведите код.**

Для непустого массива применяют reduce((m, x) =&gt; Math.max(m, x), -Infinity). Для пустого набора в интерфейсе выводят прочерк.

**3. Как с помощью reduce сгруппировать массив объектов по значению поля? Приведите пример.**

В накопителе создают массив по ключу группы, добавляют в него запись и возвращают накопитель. В работе внутри района есть ещё ключ статуса.

**4. Почему [10, 2, 1]. sort () без компаратора даёт неверный для чисел результат?**

По умолчанию sort сравнивает строковые представления, поэтому 10 идёт перед 2. Числа сортируют компаратором (a, b) =&gt; a - b.

**5. Как отсортировать массив объектов по числовому полю? По строковому полю с учётом кириллицы?**

Для убывания нагрузки возвращают b.value - a.value. Если разность равна нулю, сравнивают второе поле, например потери.

**6. Чем отличается some от every ? Приведите примеры, когда каждый из методов возвращает true.**

some ищет хотя бы одно превышение, every проверяет все записи. Для пустого массива результаты соответственно false и true.

**7. Чем отличается find от findIndex ? Что возвращает каждый метод при отсутствии совпадений?**

find возвращает первый подходящий элемент или undefined. findIndex возвращает индекс или −1.

**8. Что такое короткозамыкание (short-circuit) в контексте some и every ? Почему это важно для больших массивов?**

После первого успеха some или первой неудачи every обход прекращается. В тесте из 10 000 значений понадобились 3 и 6 вызовов.

**9. Как с помощью join и split преобразовать массив в CSV-строку и обратно? Приведите пример.**

join собирает поля через разделитель. split делит обратно и даёт строки. Числа преобразуют явно, а для кавычек и запятых внутри полей нужен полноценный CSV-парсер.

**10. Как проверить, что методы sort и reverse не мутировали исходный массив, если это важно? Приведите способ копирования.**

Перед sort и reverse делают slice или копию разворотом. После вызова исходный порядок идентификаторов сравнивают с сохранённым.

## Запуск

Откройте index.html в корне папки lab9_inf и выберите уровень. Все ресурсы подключены локально.
