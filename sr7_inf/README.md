# Самостоятельная работа № 7. Работа с массивами и объектами

СКФУ · Институт перспективной инженерии  
Департамент цифровых, робототехнических систем и электроники  
Дисциплина «Информационные технологии и программирование»  
Мирзаханян Артем Геннадьевич · ПИЖ-б-о-26-2  
Проверила к.п.н., доцент Альбекова З. М.  
Ставрополь, 2026 · Вариант 6 · три уровня

https://github.com/artemm25/html_labs/tree/main/sr7_inf

## Цель работы

Научиться хранить данные в массивах и вложенных объектах и выводить их в браузере. Сравнить методы, изменяющие массив, с методами, создающими новую коллекцию. Построить отчёт по операциям семьи без изменения исходных записей.

## Задания варианта 6

1. [Карточка студента](level1/index.html) — Задание 6. Создать объект студента и вывести имя, фамилию, группу и средний балл с типами. Object.entries даёт пары для перебора. Первые три поля имеют тип string, учебное значение 4,6 имеет тип number.
2. [Список покупок](level2/index.html) — Задание 21. Ограничить покупки по цене и преобразовать их в строки. При лимите 200 рублей остаются яблоки, молоко и сыр. Сыр стоит ровно 200 рублей, поэтому включён в результат.
3. [Семейный бюджет](level3/index.html) — Задание 36. Сгруппировать семейные операции по категориям и отдельно подсчитать доходы и расходы. Метод reduce суммирует две покупки еды до 6500 рублей. Доходы равны 62 800, расходы 8600, остаток 54 200 рублей.

## Теоретические сведения

Массив создают литералом, методом Array.of либо Array.from. Индексация начинается с нуля. Длина length на единицу больше наибольшего занятого индекса в плотном массиве. Значение последнего элемента можно получить через at(-1). Разреженный массив может содержать пропуски, поэтому длина не всегда равна количеству явно записанных значений.

Методы push и unshift добавляют позиции с разных сторон. pop и shift удаляют крайние элементы. Метод splice изменяет массив начиная с заданного индекса и возвращает удалённые значения. При поиске индекса сначала проверяют, найден ли элемент, поскольку индекс −1 у splice означает последний элемент. Метод concat объединяет массивы в новый набор.

Перебор forEach подходит для вывода строк. Его результат равен undefined. Метод map возвращает преобразованные значения, filter сохраняет исходные элементы, прошедшие проверку. Сами эти методы не требуют изменения входных данных, но обработчик может случайно изменить вложенный объект. Поэтому цену со скидкой в примере записывают в отдельную копию.

Объект связывает имена с данными и методами. Обращение cart.owner.name проходит от корзины к покупателю, затем к имени. Эту же запись можно разобрать деструктуризацией const { owner: { name } } = cart. Вызов cart.total() передаёт объект корзины как this. Обычная функция подходит для метода, а стрелка внутри reduce использует внешнюю область.

При присваивании массива другой переменной копируется ссылка. Поверхностную копию создают методом slice, но вложенные записи остаются общими. В бюджете заморожены и сам массив, и каждая операция. Накопитель reduce создаётся при вызове агрегатора. В нём отдельно обновляются итог по типу и сумма категории, поэтому достаточно одного прохода по операциям.

## Ход выполнения

[Начальная страница](index.html) открывает все задания. В каждом каталоге level1, level2 или level3 находится index.html и внешняя таблица css/style.css.

В папке tasks находятся страницы общей части, в js — их скрипты. [Вариант 06](variants/variant-06/index.html) объединяет три уровня. Ветка feature/variant-06 объединена с main. [Коммит слияния](https://github.com/artemm25/html_labs/commit/d0cff489bf1dac9a40f085b9adf7fccc43670943).

### Создание массива

Исходный каталог содержит четыре товара. Первый элемент получен по индексу 0, последний методом at(-1).

[Открыть пример](tasks/task-1-arrays.html)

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
  const products = [
    { title: 'Клавиатура', price: 7900 },
    { title: 'Коврик', price: 590 },
    { title: 'Монитор', price: 24900 },
    { title: 'Кабель', price: 350 },
  ];
  show(
    'Каталог',
    products.map((x) => x.title),
  );
  show('Количество', products.length);
  show('Первый', products[0]);
  show('Последний', products.at(-1));
})();
~~~

### Методы массива

Для каждого вызова сохранено состояние до и после. После concat наушники появились только в возвращённом массиве.

[Открыть пример](tasks/task-2-methods.html)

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
  const products = [
    { title: 'Клавиатура', price: 7900 },
    { title: 'Коврик', price: 590 },
    { title: 'Монитор', price: 24900 },
    { title: 'Кабель', price: 350 },
  ];
  const items = products.map((x) => x.title);
  for (const [method, ...args] of [
    ['push', 'USB-хаб'],
    ['unshift', 'Мышь'],
    ['splice', 4, 1],
    ['pop'],
    ['shift'],
    ['concat', ['Наушники']],
  ]) {
    show(method + ' · до', items.slice());
    show('Возвращено', items[method](...args));
    show('После', items.slice());
  }
})();
~~~

### Перебор и скидки

Отобраны цены меньше 2000 рублей. После скидки 10% мышь стоит 1350, коврик 531, USB-хаб 1161 рубль.

[Открыть пример](tasks/task-3-iteration.html)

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
  const products = [
    { title: 'Клавиатура', price: 7900 },
    { title: 'Коврик', price: 590 },
    { title: 'Монитор', price: 24900 },
    { title: 'Кабель', price: 350 },
  ];
  products.push({ title: 'USB-хаб', price: 1290 });
  products.unshift({ title: 'Мышь', price: 1500 });
  products.splice(4, 1);
  show(
    'До отбора',
    products.map((x) => x.title),
  );
  const budget = products.filter((x) => x.price < 2000);
  show(
    'После filter',
    budget.map((x) => x.price),
  );
  console.assert(budget.every((x) => x.price < 2000));
  const discounted = budget.map((x) => ({ ...x, price: Math.round(x.price * 0.9) }));
  discounted.forEach((x) => show(x.title, x.price + ' руб.'));
  show(
    'После map исходные цены',
    products.map((x) => x.price),
  );
})();
~~~

### Вложенные объекты и корзина

Два коврика по 590 рублей и монитор за 24 900 дают 26 080 рублей. Метод applyDiscount(15) вернул 22 168 рублей. Результат проверен console.assert.

[Открыть пример](tasks/task-4-objects.html)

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
  const cart = {
    owner: { name: 'Анна Смирнова', city: 'Ставрополь' },
    items: [],
    add(product, qty = 1) {
      this.items.push({ ...product, qty });
      return this.items.length;
    },
    total() {
      return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    },
    applyDiscount(percent) {
      return this.total() * (1 - percent / 100);
    },
  };
  show('Покупатель', cart.owner.name);
  show('До добавления', cart.items.slice());
  cart.add({ title: 'Коврик', price: 590 }, 2);
  cart.add({ title: 'Монитор', price: 24900 });
  cart.items.forEach((x) => show(x.title, x.price + ' ₽ × ' + x.qty));
  show('Итого', cart.total() + ' ₽');
  show('Со скидкой 15%', cart.applyDiscount(15) + ' ₽');
  console.assert(cart.total() === 26080 && cart.applyDiscount(15) === 22168);
})();
~~~

### 3.1. Базовый уровень. Карточка студента

Задание 6. Создать объект студента и вывести имя, фамилию, группу и средний балл с типами. Object.entries даёт пары для перебора. Первые три поля имеют тип string, учебное значение 4,6 имеет тип number.

[level1/js/script.js](level1/js/script.js)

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
  const student = {
    name: 'Артем',
    surname: 'Мирзаханян',
    group: 'ПИЖ-б-о-26-2',
    average: 4.6,
  };
  Object.entries(student).forEach(([key, value]) =>
    show(key, value + ' (' + typeof value + ')'),
  );
})();
~~~

### 3.2. Средний уровень. Список покупок

Задание 21. Ограничить покупки по цене и преобразовать их в строки. При лимите 200 рублей остаются яблоки, молоко и сыр. Сыр стоит ровно 200 рублей, поэтому включён в результат.

Файл [level2/css/style.css](level2/css/style.css) совпадает с level1/css/style.css.

[level2/js/script.js](level2/js/script.js)

~~~js
'use strict';
(() => {
  const goods = [
    { name: 'Яблоки', price: 135 },
    { name: 'Чай', price: 285 },
    { name: 'Молоко', price: 98 },
    { name: 'Сыр', price: 200 },
  ];
  function solve(limit) {
    if (!limit || !Number.isFinite(+limit) || limit < 0)
      throw Error('Укажите неотрицательный лимит.');
    const list = goods
      .filter((item) => item.price <= Number(limit))
      .map((item) => item.name + ' - ' + item.price + ' руб.');
    return (
      'Исходный список — ' +
      goods.map((x) => x.name + ' ' + x.price).join(', ') +
      '\n\n' +
      (list.join('\n') || 'Нет подходящих товаров.')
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

### 3.3. Продвинутый уровень. Семейный бюджет

Задание 36. Сгруппировать семейные операции по категориям и отдельно подсчитать доходы и расходы. Метод reduce суммирует две покупки еды до 6500 рублей. Доходы равны 62 800, расходы 8600, остаток 54 200 рублей.

Файл [level3/css/style.css](level3/css/style.css) совпадает с level1/css/style.css.

[level3/js/script.js](level3/js/script.js)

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
  // Исходные операции доступны только для чтения.
  const operations = Object.freeze(
    [
      ['Доход', 'Зарплата', 62000],
      ['Расход', 'Еда', 4000],
      ['Доход', 'Проценты', 800],
      ['Расход', 'Транспорт', 2100],
      ['Расход', 'Еда', 2500],
    ].map(([type, category, amount]) => Object.freeze({ type, category, amount })),
  );
  // Аккумулятор создаётся заново для каждого отчёта.
  function aggregate(items) {
    return items.reduce(
      (result, { type, category, amount }) => {
        result[type] += amount;
        result.categories[category] = (result.categories[category] || 0) + amount;
        return result;
      },
      { Доход: 0, Расход: 0, categories: {} },
    );
  }
  operations.forEach((x) => show(x.type + ' · ' + x.category, x.amount + ' ₽'));
  const report = aggregate(operations);
  Object.entries(report.categories).forEach(([name, total]) =>
    show('Итого · ' + name, total + ' ₽'),
  );
  show('Доходы', report.Доход);
  show('Расходы', report.Расход);
  show('Остаток', report.Доход - report.Расход + ' ₽');
})();
~~~

## Реализация и проверка

Проверка Nu HTML Checker не выявила ошибок разметки. Страницы проверены в Microsoft Edge.

Метод|Действие|Результат
---|---|---
push, unshift|Добавляют в конец и начало|Новая длина
pop, shift|Извлекают с конца и начала|Удалённый элемент
splice|Удаляет по индексу|Массив удалённых позиций
concat|Объединяет массивы|Новый массив
filter, map|Отбирают и преобразуют|Новые массивы

## Скриншоты

**Создание массива · Вывод в Console**

![Создание массива · Вывод в Console](report/screenshots/task-1-arrays-console.png)

**Создание массива**

![Создание массива](report/screenshots/task-1-arrays.png)

**Карточка студента · Вывод в Console**

![Карточка студента · Вывод в Console](report/screenshots/task-1-level-console.png)

**Карточка студента**

![Карточка студента](report/screenshots/task-1-level.png)

**Список покупок · Вывод в Console**

![Список покупок · Вывод в Console](report/screenshots/task-2-level-console.png)

**Список покупок**

![Список покупок](report/screenshots/task-2-level.png)

**Методы массива · Вывод в Console**

![Методы массива · Вывод в Console](report/screenshots/task-2-methods-console.png)

**Методы массива**

![Методы массива](report/screenshots/task-2-methods.png)

**Перебор и скидки · Вывод в Console**

![Перебор и скидки · Вывод в Console](report/screenshots/task-3-iteration-console.png)

**Перебор и скидки**

![Перебор и скидки](report/screenshots/task-3-iteration.png)

**Семейный бюджет · Вывод в Console**

![Семейный бюджет · Вывод в Console](report/screenshots/task-3-level-console.png)

**Семейный бюджет**

![Семейный бюджет](report/screenshots/task-3-level.png)

**Вложенные объекты и корзина · Вывод в Console**

![Вложенные объекты и корзина · Вывод в Console](report/screenshots/task-4-objects-console.png)

**Вложенные объекты и корзина**

![Вложенные объекты и корзина](report/screenshots/task-4-objects.png)

## Вывод

Разделение отбора и преобразования позволило сохранить исходные цены. В бюджете записи заморожены, а агрегаты создаются заново. Повторный расчёт не изменяет список операций.

## Ответы на контрольные вопросы

**1. Чем отличаются методы push и unshift, pop и shift? Что возвращает каждый из них?**

push и unshift добавляют в конец и начало, возвращая длину. pop и shift удаляют с конца и начала, возвращая удалённое значение либо undefined.

**2. Какие из методов push, splice, concat, map, filter изменяют исходный массив, а какие - нет?**

push и splice меняют массив. concat, map и filter создают новые массивы, но ссылки на вложенные объекты могут совпадать.

**3. Что вернёт обращение к элементу массива по несуществующему индексу? Почему это опасно?**

Обычно получается undefined, потому что такого свойства нет. Перед обращением к полям результата нужно проверить его наличие.

**4. В чём разница между forEach и map? Приведите пример ситуации, где нужен именно forEach.**

forEach подходит для вывода строк. map возвращает результаты обработчика, например новый список цен после скидки.

**5. Что возвращает filter, если ни один элемент не удовлетворяет условию?**

Возвращается пустой массив с длиной 0.

**6. Какие три аргумента получает колбэк метода forEach?**

Колбэк получает значение, индекс и исходный массив.

**7. Чем массив отличается от объекта с точки зрения типов данных в JavaScript?**

Для обоих typeof даёт object. Массив имеет специальное свойство length и индексную семантику. Проверка выполняется через Array.isArray.

**8. Как добавить новое свойство в объект и как удалить существующее?**

Присваивание student.course = 1 создаёт поле. Выражение delete student.course удаляет его, если свойство конфигурируемо.

**9. Что означает ключевое слово this внутри метода объекта? На что оно указывает?**

При вызове cart.total() обычный метод получает cart в качестве this. При отдельном вызове сохранённой функции привязка теряется.

**10. Как получить доступ к вложенному свойству объекта третьего уровня вложенности?**

Используют cart.owner.name или cart.owner?.name. Второй вариант вернёт undefined при отсутствии owner.

**11. Как перебрать собственные свойства объекта? Чем отличается for...in от Object.keys()?**

Object.keys перечисляет собственные перечислимые строковые ключи, Object.entries возвращает пары. for...in также видит перечислимые свойства прототипа.

**12. Почему const arr = [1, 2, 3]; arr.push(4); не вызывает ошибки, хотя массив объявлен через const?**

const фиксирует ссылку на массив. Метод push меняет содержимое того же объекта, поэтому присваивания переменной нет.

**13. Что произойдёт при выполнении const b = a; для объектов? Как получить независимую копию?**

Обе переменные ссылаются на один объект. Разворот {...a} создаёт поверхностную копию, structuredClone подходит для глубокой копии поддерживаемых данных.

**14. Как с помощью concat объединить три массива? Изменится ли исходный массив?**

a.concat(b, c) создаёт новый массив в порядке a, b, c. Исходные массивы сохраняются.

**15. Как найти последний элемент массива, не зная его длины заранее?**

Последнее значение возвращает arr.at(-1) или arr[arr.length - 1]. Для пустого массива обычно получается undefined.

## Источники

1. MDN Web Docs. Array. https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Array (дата обращения 27.12.2026).
2. MDN Web Docs. Object. https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Object (дата обращения 27.12.2026).
3. MDN Web Docs. Функции. https://developer.mozilla.org/ru/docs/Web/JavaScript/Guide/Functions (дата обращения 27.12.2026).
4. Ecma International. ECMAScript Language Specification. https://tc39.es/ecma262/ (дата обращения 27.12.2026).
5. WHATWG. HTML Standard. https://html.spec.whatwg.org/ (дата обращения 27.12.2026).
6. MDN Web Docs. Array.prototype.reduce(). https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce (дата обращения 27.12.2026).

## Запуск

Откройте index.html в корне папки sr7_inf и выберите уровень. Все ресурсы подключены локально. Общие задания открываются по ссылкам под списком уровней. Вывод продублирован во вкладке Console инструментов разработчика.
