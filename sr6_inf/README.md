# Самостоятельная работа № 6. JavaScript. Переменные, типы, функции

СКФУ · Институт перспективной инженерии  
Департамент цифровых, робототехнических систем и электроники  
Дисциплина «Информационные технологии и программирование»  
Мирзаханян Артем Геннадьевич · ПИЖ-б-о-26-2  
Проверила к.п.н., доцент Альбекова З. М.  
Ставрополь, 2026 · Вариант 6 · три уровня

https://github.com/artemm25/html_labs/tree/main/sr6_inf

## Цель работы

Освоить базовый синтаксис языка JavaScript и получить практические навыки написания скриптов, работающих в браузере: изучить способы объявления переменных (var, let, const) и понять различия между ними; научиться определять и преобразовывать базовые типы данных (string, number, boolean, null, undefined); освоить условные конструкции (if, switch) и циклы (for, while); научиться объявлять и вызывать функции всех трёх видов: function declaration, function expression, стрелочные функции;закрепить навыки отладки через консоль браузера и подключения внешнего JS-файла к HTML-документу.

## Задания варианта 6

1. [Средний балл](level1/index.html) — Ввести три целые оценки от 1 до 5. В строках 4–7 значения проверяются и усредняются, в строках 9–22 switch выбирает характеристику по округлённому баллу. Для 5, 4 и 5 получается 4.67 и «отлично». Пустое поле вызывает сообщение об ошибке.
2. [Перевод температур](level2/index.html) — Перевести число между C, F и K. Функция convertTemp в строках 3–11 сначала получает значение в градусах Цельсия. Цикл в строках 19–23 строит 11 строк таблицы. Для 25 °C получается 77 °F. Единица X отклоняется.
3. [Статистика текста](level3/index.html) — Подсчитать символы, слова и предложения, найти самое частое слово и первые пять по частоте. В строках 6–15 слова приводятся к нижнему регистру, объект хранит частоты. В строке «Кот, кот! Пёс.» 14 символов, три слова и два предложения. Слово «кот» встречается дважды.

## Теоретические сведения

В JavaScript тип относится к текущему значению. Числа, строки, логические значения, undefined, null, symbol и bigint относятся к примитивам. Объекты хранят свойства. Текст из поля формы сначала проверяется на пустоту, затем преобразуется в число. Для проверки границ удобно совместить Number.isFinite или Number.isInteger с логическими условиями.

Объявление var имеет область функции. Переменные let и const ограничены блоком. Первую можно переназначить, вторая сохраняет привязку. Изменяемый объект в const остаётся доступен для записи свойств. Строгий режим предотвращает случайное создание глобальных переменных при присваивании.

Условие if подходит для проверки диапазона. В switch сравнивается одно выражение с набором допустимых значений. Цикл for используется при заданном шаге, for...of перебирает значения массива, while продолжает работу, пока условие истинно. Для среднего балла округление выполняется после суммирования.

Обычное объявление функции доступно до строки определения. Функциональное выражение можно присвоить переменной, стрелочную функцию удобно передать как обработчик массива. Скрипт defer запускается после разбора HTML, поэтому обработчик submit получает готовые поля. Вызов preventDefault сохраняет страницу при повторных расчётах.

## Ход выполнения

[Начальная страница](index.html) открывает все задания. В каждом каталоге level1, level2 или level3 находится index.html и внешняя таблица css/style.css.

В папке tasks находятся страницы общей части, в js — их скрипты. [Вариант 06](variants/variant-06/index.html) объединяет три уровня. Ветка feature/variant-06 объединена с main. [Коммит слияния](https://github.com/artemm25/html_labs/commit/d0cff489bf1dac9a40f085b9adf7fccc43670943).

### Переменные и область видимости

Изменение локального count до 3 не затрагивает внешнее значение 1. Содержимое объекта можно изменить при постоянной ссылке.

[Открыть пример](tasks/task-1-variables.html)

~~~js
'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  let count = 1;
  const unit = 'шт.';
  {
    let count = 3;
    show('Внутри блока', count + unit);
  }
  show('После блока', count + unit);
  const device = { active: false };
  device.active = true;
  show('Свойство const-объекта', device.active);
})();
~~~

### Типы и преобразования

При преобразовании строки «42» в число добавление единицы даёт 43. Без преобразования результатом будет строка «421».

[Открыть пример](tasks/task-2-types.html)

~~~js
'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  for (const v of ['42', 42, true, null, undefined, 12n, Symbol('a'), {}])
    show(String(v), typeof v);
  show('Число из строки', Number('42') + 1);
  show('Строка плюс число', '42' + 1);
  show('Логическое значение строки 0', Boolean('0'));
})();
~~~

### Ветвления и циклы

Условие проверяет остаток от деления на два. После цикла for выполнен обратный отсчёт с помощью while.

[Открыть пример](tasks/task-3-loops.html)

~~~js
'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0) show('Чётное', i);
    else show('Нечётное', i);
  }
  let x = 3;
  while (x > 0) show('Отсчёт', x--);
})();
~~~

### Функции и площади фигур

Три функции вычисляют площади круга, прямоугольника и треугольника. Для радиуса 3 получено 28,27. Отдельный цикл строит таблицу для радиусов от 1 до 10.

[Открыть пример](tasks/task-4-functions.html)

~~~js
'use strict';
(() => {
  function show(name, data) {
    const p = document.createElement('p');
    p.textContent =
      name + ' — ' + (typeof data === 'object' ? JSON.stringify(data) : data);
    document.querySelector('.result').append(p);
    console.log(name, data);
  }
  const rectangle = function (a, b) {
    return a * b;
  };
  const circle = (r) => Math.PI * r ** 2;
  function solve(shape, x, y) {
    const a = Number(x),
      b = Number(y);
    if (
      !Number.isFinite(a) ||
      a <= 0 ||
      (shape !== 'Круг' && (!Number.isFinite(b) || b <= 0))
    )
      throw Error('Укажите положительные размеры.');
    switch (shape) {
      case 'Круг':
        return circle(a).toFixed(2);
      case 'Треугольник':
        return (rectangle(a, b) / 2).toFixed(2);
      default:
        return rectangle(a, b).toFixed(2);
    }
  }
  function update(event) {
    event?.preventDefault();
    let message;
    try {
      message = solve(
        ...Array.from(document.querySelectorAll('input,textarea,select'), (el) =>
          el.value.trim(),
        ),
      );
    } catch (error) {
      message = error.message;
    }
    document.querySelector('.result').textContent = message;
    console.log(message);
  }
  document.querySelector('form').onsubmit = update;
  update();
  for (let r = 1; r <= 10; r++) {
    const s = 'r = ' + r + ', S = ' + circle(r).toFixed(2);
    console.log(s);
    document.querySelector('pre').textContent += s + '\n';
  }
})();
~~~

### 3.1. Базовый уровень. Средний балл

Ввести три целые оценки от 1 до 5. В строках 4–7 значения проверяются и усредняются, в строках 9–22 switch выбирает характеристику по округлённому баллу. Для 5, 4 и 5 получается 4.67 и «отлично». Пустое поле вызывает сообщение об ошибке.

[level1/js/script.js](level1/js/script.js)

~~~js
'use strict';
(() => {
  function solve(...values) {
    const grades = values.map(Number);
    if (!grades.every((x) => Number.isInteger(x) && x >= 1 && x <= 5))
      throw Error('Введите три целых оценки от 1 до 5.');
    const mean = grades.reduce((sum, x) => sum + x, 0) / 3;
    let rating;
    switch (Math.round(mean)) {
      case 5:
        rating = 'отлично';
        break;
      case 4:
        rating = 'хорошо';
        break;
      case 3:
        rating = 'удовлетворительно';
        break;
      default:
        rating = 'неудовлетворительно';
    }
    return mean.toFixed(2) + ' · ' + rating;
  }
  function update(event) {
    event?.preventDefault();
    let message;
    try {
      message = solve(
        ...Array.from(document.querySelectorAll('input,textarea,select'), (el) =>
          el.value.trim(),
        ),
      );
    } catch (error) {
      message = error.message;
    }
    document.querySelector('.result').textContent = message;
    console.log(message);
  }
  document.querySelector('form').onsubmit = update;
  update();
})();
~~~

### 3.2. Средний уровень. Перевод температур

Перевести число между C, F и K. Функция convertTemp в строках 3–11 сначала получает значение в градусах Цельсия. Цикл в строках 19–23 строит 11 строк таблицы. Для 25 °C получается 77 °F. Единица X отклоняется.

Файл [level2/css/style.css](level2/css/style.css) совпадает с level1/css/style.css.

[level2/js/script.js](level2/js/script.js)

~~~js
'use strict';
(() => {
  function convertTemp(value, from, to) {
    if (![from, to].every((u) => ['C', 'F', 'K'].includes(u)))
      throw Error('Допустимые единицы — C, F, K.');
    if (value === '' || !Number.isFinite(Number(value))) throw Error('Введите число.');
    const x = Number(value),
      c = from === 'F' ? (x - 32) / 1.8 : from === 'K' ? x - 273.15 : x;
    if (c < -273.15000001) throw Error('Температура ниже абсолютного нуля.');
    return to === 'F' ? c * 1.8 + 32 : to === 'K' ? c + 273.15 : c;
  }
  function solve(value, from, to) {
    return (
      convertTemp(value, from.toUpperCase(), to.toUpperCase()).toFixed(2) +
      ' ' +
      to.toUpperCase()
    );
  }
  for (let c = 0; c <= 100; c += 10) {
    const row = document.querySelector('tbody').insertRow();
    for (const unit of ['C', 'F', 'K'])
      row.insertCell().textContent = convertTemp(c, 'C', unit).toFixed(2);
  }
  function update(event) {
    event?.preventDefault();
    let message;
    try {
      message = solve(
        ...Array.from(document.querySelectorAll('input,textarea,select'), (el) =>
          el.value.trim(),
        ),
      );
    } catch (error) {
      message = error.message;
    }
    document.querySelector('.result').textContent = message;
    console.log(message);
  }
  document.querySelector('form').onsubmit = update;
  update();
})();
~~~

### 3.3. Продвинутый уровень. Статистика текста

Подсчитать символы, слова и предложения, найти самое частое слово и первые пять по частоте. В строках 6–15 слова приводятся к нижнему регистру, объект хранит частоты. В строке «Кот, кот! Пёс.» 14 символов, три слова и два предложения. Слово «кот» встречается дважды.

Файл [level3/css/style.css](level3/css/style.css) совпадает с level1/css/style.css.

[level3/js/script.js](level3/js/script.js)

~~~js
'use strict';
(() => {
  function solve() {
    const text = document.querySelector('textarea').value;
    if (!text.trim()) throw Error('Введите текст.');
    const words =
      text.toLocaleLowerCase('ru').match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu) || [];
    const counts = Object.create(null);
    for (const word of words) counts[word] = (counts[word] || 0) + 1;
    const top = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    const sentences = text
      .split(/[.!?…]+/u)
      .filter((s) => /[\p{L}\p{N}]/u.test(s)).length;
    return (
      'Символов с пробелами — ' +
      [...text].length +
      '   ·   Слов — ' +
      words.length +
      '   ·   Предложений — ' +
      sentences +
      '\nСамое частое слово — ' +
      (top[0]?.[0] || 'нет') +
      '\n\nТоп-5\n' +
      top.map(([w, n], i) => i + 1 + '. ' + w + ' — ' + n).join('\n')
    );
  }
  function update(event) {
    event?.preventDefault();
    let message;
    try {
      message = solve(
        ...Array.from(document.querySelectorAll('input,textarea,select'), (el) =>
          el.value.trim(),
        ),
      );
    } catch (error) {
      message = error.message;
    }
    document.querySelector('.result').textContent = message;
    console.log(message);
  }
  document.querySelector('form').onsubmit = update;
  update();
})();
~~~

## Реализация и проверка

Проверка Nu HTML Checker не выявила ошибок разметки. Страницы проверены в Microsoft Edge.

Проверка|Почему это важно
---|---
Округление|Для характеристики нужен целый балл, для вывода нужны два десятичных знака
Абсолютный ноль|Проверка выполняется после перехода к °C
Равная частота|Стабильная сортировка сохраняет порядок первого появления

## Скриншоты

**Средний балл · Вывод в Console**

![Средний балл · Вывод в Console](report/screenshots/task-1-level-console.png)

**Средний балл**

![Средний балл](report/screenshots/task-1-level.png)

**Переменные и область видимости · Вывод в Console**

![Переменные и область видимости · Вывод в Console](report/screenshots/task-1-variables-console.png)

**Переменные и область видимости**

![Переменные и область видимости](report/screenshots/task-1-variables.png)

**Перевод температур · Вывод в Console**

![Перевод температур · Вывод в Console](report/screenshots/task-2-level-console.png)

**Перевод температур**

![Перевод температур](report/screenshots/task-2-level.png)

**Типы и преобразования · Вывод в Console**

![Типы и преобразования · Вывод в Console](report/screenshots/task-2-types-console.png)

**Типы и преобразования**

![Типы и преобразования](report/screenshots/task-2-types.png)

**Статистика текста · Вывод в Console**

![Статистика текста · Вывод в Console](report/screenshots/task-3-level-console.png)

**Статистика текста**

![Статистика текста](report/screenshots/task-3-level.png)

**Ветвления и циклы · Вывод в Console**

![Ветвления и циклы · Вывод в Console](report/screenshots/task-3-loops-console.png)

**Ветвления и циклы**

![Ветвления и циклы](report/screenshots/task-3-loops.png)

**Функции и площади фигур · Вывод в Console**

![Функции и площади фигур · Вывод в Console](report/screenshots/task-4-functions-console.png)

**Функции и площади фигур**

![Функции и площади фигур](report/screenshots/task-4-functions.png)

## Вывод

Проверка ввода до вычислений предотвращает подмену пустой строки нулём. Переход через общую единицу сократил число формул. Счётчик объединяет слова разного регистра. Разделение предложений по знакам препинания может разделить сокращение.

## Ответы на контрольные вопросы

**1. В чём разница между var, let и const по области видимости и поднятию (hoisting)?**

var ограничена функцией и до присваивания читается как undefined. let и const имеют блочную область и недоступны до инициализации.

**2. Почему const не делает объект неизменяемым? Как получить действительно неизменяемый объект?**

const запрещает замену ссылки. Object.freeze блокирует изменение собственных полей, а вложенные объекты для глубокой защиты замораживают отдельно.

**3. Что такое «временная мёртвая зона» (TDZ) и как она проявляется?**

TDZ длится от входа в область до инициализации let или const. Чтение в этот период вызывает ReferenceError.

**4. Перечислите примитивные типы JavaScript. Почему typeof null возвращает "object"?**

Примитивы — undefined, null, boolean, string, number, bigint и symbol. Результат typeof null равен object из-за исторической особенности языка.

**5. Чем отличается null от undefined? Приведите ситуации, в которых возникает каждое из значений.**

null задаёт намеренное отсутствие, например сброшенный выбор. undefined возвращается при чтении отсутствующего свойства.

**6. Что такое динамическая типизация и чем она отличается от статической?**

В JavaScript тип относится к значению. Переменной можно последовательно присвоить число и строку. При статической типизации допустимые типы контролируются до выполнения.

**7. В чём разница между == и ===? Приведите пример, где различие критично.**

Двойное равенство допускает преобразование типов. Пустая строка == 0 даёт true, а строгое сравнение === даёт false.

**8. Какие значения являются ложными (falsy)? Почему Boolean('0') === true, а Boolean(0) === false?**

Ложны false, 0, -0, 0n, пустая строка, null, undefined и NaN. Строка «0» непустая и истинна.

**9. Как корректно проверить, что значение является числом? Почему isNaN('abc') и Number.isNaN('abc') дают разные результаты?**

Пустой ввод отсеивают до Number, затем применяют Number.isFinite. Глобальный isNaN преобразует строку abc в NaN, Number.isNaN проверяет исходное значение.

**10. Чем switch отличается от цепочки if...else if? Что произойдёт без break и когда fallthrough полезен?**

switch сравнивает одно значение строго с вариантами case. Без break выполнение продолжается, что удобно при общей обработке оценок 1 и 2. if допускает диапазоны.

**11. Чем for...of отличается от for...in? Что произойдёт при применении for...in к массиву?**

for...of перебирает значения итерируемого объекта. for...in перечисляет строковые ключи, в том числе унаследованные перечислимые свойства массива.

**12. Чем break отличается от continue? Приведите пример, где их перепутать особенно опасно.**

break завершает цикл, continue пропускает итерацию. При фильтрации одна неверная запись не должна прерывать обработку остальных.

**13. Перечислите три способа объявления функции и укажите ключевые различия между ними.**

Объявление функции доступно до строки определения. Функциональное выражение создаётся при вычислении, стрелка дополнительно сохраняет внешний this.

**14. Что происходит с this внутри стрелочной функции? Почему стрелочные функции не подходят для методов объекта?**

Стрелочная функция получает this из окружения. Для метода, обращающегося к объекту вызова, подходит обычная функция.

**15. Что такое замыкание? Объясните на примере счётчика, почему переменная сохраняет значение между вызовами.**

Вложенная функция сохраняет доступ к переменным внешнего вызова. Счётчик возвращает функцию, которая при каждом вызове увеличивает один и тот же let count.

**16. Что вернёт функция без return? Что произойдёт с кодом после return?**

Без явного возврата получается undefined. return прекращает выполнение функции, при выходе из try выполняется предусмотренный finally.

**17. Чем map отличается от forEach? Когда нужен reduce?**

map формирует массив результатов. forEach выполняет действие для каждого элемента. reduce сводит набор к сумме или структуре.

**18. Что такое функции высшего порядка и callback? Приведите пример из встроенных методов массива.**

Функция высшего порядка принимает либо возвращает функцию. В grades.map(Number) обработчиком служит Number.

**19. Зачем нужен event.preventDefault() при обработке отправки формы?**

preventDefault отменяет стандартную отправку формы. Страница сохраняет поля и показывает вычисленный результат без перезагрузки.

**20. Что такое строки-шаблоны (template literals) и какие возможности они дают по сравнению с конкатенацией?**

Обратные кавычки поддерживают интерполяцию выражений через ${…} и многострочный текст, поэтому не приходится разбивать строку на части.

## Источники

1. MDN Web Docs. Array. https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Array (дата обращения 27.12.2026).
2. MDN Web Docs. Object. https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Object (дата обращения 27.12.2026).
3. MDN Web Docs. Функции. https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Functions (дата обращения 27.12.2026).
4. Ecma International. ECMAScript Language Specification. https://tc39.es/ecma262/ (дата обращения 27.12.2026).
5. WHATWG. HTML Standard. https://html.spec.whatwg.org/ (дата обращения 27.12.2026).
6. MDN Web Docs. Array.prototype.reduce(). https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce (дата обращения 27.12.2026).

## Запуск

Откройте index.html в корне папки sr6_inf и выберите уровень. Все ресурсы подключены локально. Общие задания открываются по ссылкам под списком уровней. Вывод продублирован во вкладке Console инструментов разработчика.
