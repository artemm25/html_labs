# Самостоятельная работа № 8. Работа с CSS-переменными и темами

СКФУ · Институт перспективной инженерии  
Департамент цифровых, робототехнических систем и электроники  
Дисциплина «Информационные технологии и программирование»  
Мирзаханян Артем Геннадьевич · ПИЖ-б-о-26-2  
Проверила к.п.н., доцент Альбекова З. М.  
Ставрополь, 2026 · Вариант 6 · три уровня

https://github.com/artemm25/html_labs/tree/main/sr8_inf

## Цель работы

Освоить механизм CSS-переменных (custom properties): объявление и использование, переопределение в медиазапросах и в контексте компонентов, реализацию переключения светлой и тёмной темы с сохранением выбора в localStorage, а также применение переменных в функциях calc() и clamp() для динамических размеров. Научиться применять эти механизмы при создании адаптивных и настраиваемых интерфейсов панелей мониторинга и рабочих мест операторов РЭС. Закрепить навыки оформления кода в соответствии со стилевыми стандартами и работы с Git в удалённых репозиториях (GitVerse, GitFlic или аналогах).

## Задания варианта 6

1. [Настройки устройства](level1/index.html) — На странице настроек сгруппированы оформление, звук и уведомления. Тема записывается в localStorage, при повторном открытии восстанавливается.
2. [Сеть связи](level2/index.html) — На панели связи тёмная и контрастная темы дополняют светлую. Модификатор card--primary меняет локальную границу. На узком экране отступы уменьшаются.
3. [Энергосеть](level3/index.html) — Панель энергосети поддерживает выбор палитры и масштаба от 80 до 150%. До отрисовки устанавливаются сохранённые значения. При выборе системной темы обработчик реагирует на смену настроек ОС.

## Теоретические сведения

Пользовательские свойства CSS наследуются и участвуют в каскаде. Общая палитра объявлена на корневом элементе. Селектор атрибута темы меняет значения для всей страницы, а класс модификатора ограничивает действие конкретной карточкой. Отдельная переменная масштаба используется как безразмерный множитель. Системные настройки учитываются до первого показа страницы.

## Ход выполнения

[Начальная страница](index.html) открывает все задания. В каждом каталоге level1, level2 или level3 находится index.html и внешняя таблица css/style.css.

### 3.1. Базовый уровень. Настройки устройства

На странице настроек сгруппированы оформление, звук и уведомления. Тема записывается в localStorage, при повторном открытии восстанавливается.

[level1/css/style.css](level1/css/style.css)

~~~css
[data-color='blue'] {
  --accent: #114ea0;
}
[data-color='berry'] {
  --accent: #922449;
}
[data-theme='dark'] {
  --ink: #f7faff;
  --paper: #101827;
  --card: #1f3047;
  --muted: #c0d0e7;
  --accent: #83edd1;
  --line: #7389a0;
}
[data-theme='dark'][data-color='blue'] {
  --accent: #98caff;
}
[data-theme='dark'][data-color='berry'] {
  --accent: #ffa5c6;
}
[data-theme='contrast'] {
  --ink: white;
  --paper: black;
  --card: black;
  --muted: white;
  --line: white;
  --accent: yellow;
}
[data-theme='contrast'][data-color='blue'] {
  --accent: cyan;
}
[data-theme='contrast'][data-color='berry'] {
  --accent: #ffbeda;
}
[data-theme='dark'] button,
[data-theme='contrast'] button {
  color: black;
}
.card--primary {
  --line: var(--accent);
  border-width: 3px;
}
body,
.card,
button {
  transition:
    background-color 0.2s,
    color 0.2s;
}
.card {
  padding: calc(var(--pad) * var(--scale));
}
@media (max-width: 640px) {
  :root {
    --gap: 12px;
    --pad: 14px;
    --radius: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none;
  }
}
~~~

[level1/js/script.js](level1/js/script.js)

~~~js
'use strict';
(() => {
  const root = document.documentElement,
    system = matchMedia('(prefers-color-scheme:dark)');
  for (const key of ['theme', 'color']) {
    const field = document.getElementById(key);
    field.value = localStorage.getItem(key) || (key === 'theme' ? 'auto' : 'green');
    field.onchange = () => {
      localStorage.setItem(key, field.value);
      root.dataset[key] =
        field.value === 'auto' ? (system.matches ? 'dark' : 'light') : field.value;
    };
  }
  system.onchange = () => {
    if (document.querySelector('#theme').value === 'auto')
      root.dataset.theme = system.matches ? 'dark' : 'light';
  };
  let scale = Number(localStorage.getItem('scale') || 1);
  function resize(delta) {
    scale = Math.min(1.5, Math.max(0.8, Math.round((scale + delta) * 10) / 10));
    root.style.setProperty('--scale', scale);
    localStorage.setItem('scale', scale);
    document.querySelector('output').textContent = Math.round(scale * 100) + '%';
  }
  resize(0);
  document.querySelector('#minus').onclick = () => resize(-0.1);
  document.querySelector('#plus').onclick = () => resize(0.1);
})();
~~~

### 3.2. Средний уровень. Сеть связи

На панели связи тёмная и контрастная темы дополняют светлую. Модификатор card--primary меняет локальную границу. На узком экране отступы уменьшаются.

Файл [level2/css/style.css](level2/css/style.css) совпадает с level1/css/style.css.

Файл [level2/js/script.js](level2/js/script.js) совпадает с level1/js/script.js.

### 3.3. Продвинутый уровень. Энергосеть

Панель энергосети поддерживает выбор палитры и масштаба от 80 до 150%. До отрисовки устанавливаются сохранённые значения. При выборе системной темы обработчик реагирует на смену настроек ОС.

Файл [level3/css/style.css](level3/css/style.css) совпадает с level1/css/style.css.

Файл [level3/js/script.js](level3/js/script.js) совпадает с level1/js/script.js.

## Реализация и проверка

Проверка Nu HTML Checker не выявила ошибок разметки. Страницы проверены в Microsoft Edge.

Свойство|Светлая|Тёмная
---|---|---
--ink, текст|#172944|#f7faff
--paper, фон|#eef3f8|#101827
--card, карточка|white|#1f3047
--muted, подпись|#465a70|#c0d0e7
--accent, акцент|#095e56|#83edd1
--line, рамка|#cbd7df|#7389a0
--gap, интервал|clamp(14px,2vw,24px)|То же
--pad, поле|clamp(16px,3vw,34px)|То же
--font, гарнитура|Arial|Arial
--radius, радиус|18px|18px
--scale, множитель|1|1

Метод|Пример
---|---
var|Чтение var(--ink)
calc|Умножение --pad на --scale
clamp|Границы размера заголовка
localStorage|Сохранение theme, color, scale
data-theme|Выбор набора цветов

## Скриншоты

**Настройки устройства · 1440 px**

![Настройки устройства · 1440 px](report/screenshots/task-1-level-1440.png)

**Настройки устройства · 375 px**

![Настройки устройства · 375 px](report/screenshots/task-1-level-375.png)

**Настройки устройства · 768 px**

![Настройки устройства · 768 px](report/screenshots/task-1-level-768.png)

**Настройки устройства · Высокий контраст**

![Настройки устройства · Высокий контраст](report/screenshots/task-1-level-contrast.png)

**Настройки устройства · Тёмная тема**

![Настройки устройства · Тёмная тема](report/screenshots/task-1-level-dark.png)

**Настройки устройства · Светлая тема**

![Настройки устройства · Светлая тема](report/screenshots/task-1-level-light.png)

**Настройки устройства**

![Настройки устройства](report/screenshots/task-1-level.png)

**Сеть связи · 1440 px**

![Сеть связи · 1440 px](report/screenshots/task-2-level-1440.png)

**Сеть связи · 375 px**

![Сеть связи · 375 px](report/screenshots/task-2-level-375.png)

**Сеть связи · 768 px**

![Сеть связи · 768 px](report/screenshots/task-2-level-768.png)

**Сеть связи · Высокий контраст**

![Сеть связи · Высокий контраст](report/screenshots/task-2-level-contrast.png)

**Сеть связи · Тёмная тема**

![Сеть связи · Тёмная тема](report/screenshots/task-2-level-dark.png)

**Сеть связи · Светлая тема**

![Сеть связи · Светлая тема](report/screenshots/task-2-level-light.png)

**Сеть связи**

![Сеть связи](report/screenshots/task-2-level.png)

**Энергосеть · 1440 px**

![Энергосеть · 1440 px](report/screenshots/task-3-level-1440.png)

**Энергосеть · 375 px**

![Энергосеть · 375 px](report/screenshots/task-3-level-375.png)

**Энергосеть · 768 px**

![Энергосеть · 768 px](report/screenshots/task-3-level-768.png)

**Энергосеть · Высокий контраст**

![Энергосеть · Высокий контраст](report/screenshots/task-3-level-contrast.png)

**Энергосеть · Тёмная тема**

![Энергосеть · Тёмная тема](report/screenshots/task-3-level-dark.png)

**Энергосеть · Светлая тема**

![Энергосеть · Светлая тема](report/screenshots/task-3-level-light.png)

**Энергосеть**

![Энергосеть](report/screenshots/task-3-level.png)

## Вывод

После перезагрузки в Edge сохранились выбранная тема и масштаб 110%. Для основного текста и фона рассчитан контраст 13,09 к 1 в светлой теме, 12,77 к 1 в тёмной, 21 к 1 в контрастной. Жёлтый акцент на чёрном даёт 19,56 к 1. Эти пары превышают порог AA для обычного текста.

## Ответы на контрольные вопросы

**1. Что такое CSS-переменные (custom properties)? Чем они отличаются от переменных препроцессоров (Sass, Less)?**

Пользовательские свойства CSS участвуют в каскаде и обычно наследуются. Переменные SCSS разрешаются компилятором до загрузки страницы.

**2. Как объявить переменную и как её использовать? Приведите пример.**

Свойство --paper объявляют в правиле :root. В background его читают через var(--paper).

**3. Что такое :root? Почему переменные чаще всего объявляют именно там?**

:root выбирает корневой элемент документа, в HTML это html. От него значения наследуются компонентами.

**4. Как задать резервное значение для переменной? Приведите синтаксис.**

В var(--accent, #095e56) второй аргумент используется, если переменная не определена или имеет гарантированно недопустимое значение.

**5. Как переопределить переменную для дочернего элемента? Приведите пример с модификатором БЭМ.**

В .card--primary переопределяется --line. Его используют сама карточка и её потомки, соседние блоки сохраняют прежний цвет.

**6. Как переопределить переменные в медиазапросе? Какие преимущества это даёт по сравнению с дублированием правил?**

Внутри @media (max-width: 640px) правило :root уменьшает --pad до 14px. Изменяются все связанные отступы.

**7. Как реализовать переключение светлой и тёмной темы через CSS- переменные и data-theme? Приведите фрагменты CSS и JS.**

Скрипт меняет dataset.theme у html. Селектор [data-theme=dark] переопределяет палитру без замены компонентов.

**8. Зачем сохранять выбор темы в localStorage? Как восстановить тему при загрузке страницы?**

localStorage сохраняет выбор между сеансами. Небольшой скрипт в head читает значение до первой отрисовки.

**9. Как учесть системные настройки пользователя (prefers-color- scheme) при выборе темы по умолчанию?**

matchMedia проверяет prefers-color-scheme. Событие change учитывается только в системном режиме, явный выбор имеет приоритет.

**10. Как использовать CSS-переменные в calc()? Какие правила синтаксиса нужно соблюдать?**

В calc(var(--pad) * var(--scale)) длина умножается на число. Вокруг знаков сложения и вычитания нужны пробелы, размерности должны быть совместимы.

## Запуск

Откройте index.html в корне папки sr8_inf и выберите уровень. Все ресурсы подключены локально. Для общего хранилища между страницами удобно открыть папку через локальный HTTP-сервер. Проверьте восстановление выбора после перезагрузки.
