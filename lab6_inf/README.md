# Лабораторная работа № 6. CSS Grid Layout

СКФУ · Институт перспективной инженерии  
Департамент цифровых, робототехнических систем и электроники  
Дисциплина «Информационные технологии и программирование»  
Мирзаханян Артем Геннадьевич · ПИЖ-б-о-26-2  
Проверила к.п.н., доцент Альбекова З. М.  
Ставрополь, 2026 · Вариант 6 · три уровня

https://github.com/artemm25/html_labs/tree/main/lab6_inf

## Цель работы

Освоить построение двумерных макетов веб-страниц средствами CSS Grid Layout, изучить синтаксис и свойства грид-контейнера (display: grid, grid-template-columns, grid-template-rows, grid-template-areas, gap, justify-content, align-content) и грид-элементов (grid-column, grid-row, grid-area, justify-self, align-self), научиться применять функции repeat(), minmax(), fit-content() и параметры auto-fill/auto-fit для создания адаптивных сеток, а также реализовать область именованных линий и именованных областей (grid-template-areas). Научиться сочетать Grid с изученным ранее Flexbox для вложенной разметки. Закрепить навыки оформления кода в соответствии со стилевыми стандартами, работы с инструментами разработчика (Grid Inspector) и размещения проекта в удалённом репозитории (GitVerse, GitFlic, GitHub).

## Задания варианта 6

1. [Паста с томатами](level1/index.html) — Три колонки рецепта образуют четыре логические области. Ингредиенты занимают одну колонку, шаги начинаются со второй и занимают два трека. Время и порции выровнены через Flexbox.
2. [Портфолио разработчика](level2/index.html) — Профиль ограничен функцией fit-content. Восемь проектов занимают по три или четыре ряда. В эксперименте с двумя карточками на ширине 900 px и gap 14 px auto-fit дал две колонки по 443 px. У auto-fill сохранились четыре трека по 214,5 px, два пустовали.
3. [Диспетчерская энергосети](level3/index.html) — Восемь областей панели занимают три равных столбца. Первая строка объединяет все треки, во второй стоят три показателя, ниже нагрузка и журнал занимают по две колонки. При ширине до 850 px области выстраиваются в одну колонку.

## Теоретические сведения

Сетка Grid задаёт линии, треки и прямоугольные области. Внешняя сетка удерживает общие границы соседних блоков, а вложенная рассчитывает доступное место независимо. Единица fr распределяет остаток после фиксированных размеров и промежутков. Свойство grid-auto-flow со значением dense позволяет заполнять пропуски карточками меньшей высоты.

## Ход выполнения

[Начальная страница](index.html) открывает все задания. В каждом каталоге level1, level2 или level3 находится index.html и внешняя таблица css/style.css.

### 3.1. Базовый уровень. Паста с томатами

Три колонки рецепта образуют четыре логические области. Ингредиенты занимают одну колонку, шаги начинаются со второй и занимают два трека. Время и порции выровнены через Flexbox.

[level1/index.html](level1/index.html)

~~~html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Паста с томатами</title>
    <link rel="stylesheet" href="css/style.css" />
  </head>
  <body>
    <header>
      <nav>
        <a href="../index.html">← Все задания</a>
        <small>ВАРИАНТ 06　 /　 УРОВЕНЬ 01</small>
      </nav>
      <h1>Паста с томатами</h1>
    </header>
    <main class="recipe">
      <div class="row card lead">
        <b>Итальянская кухня</b>
        <span>25 минут</span>
        <span>2 порции</span>
      </div>
      <section class="card ingredients">
        <h2>Ингредиенты</h2>
        <ul>
          <li>Спагетти — 200 г</li>
          <li>Черри — 300 г</li>
          <li>Чеснок — 2 зубчика</li>
          <li>Оливковое масло — 2 ст. л.</li>
          <li>Соль и базилик</li>
        </ul>
      </section>
      <section class="card steps">
        <h2>Приготовление</h2>
        <ol>
          <li>Отварите спагетти до состояния аль денте.</li>
          <li>
            Прогрейте измельчённый чеснок в масле, добавьте половинки черри и тушите 7
            минут.
          </li>
          <li>
            Переложите пасту в сковороду. Перемешивайте минуту, добавляя воду от варки.
          </li>
          <li>Посолите и украсьте базиликом.</li>
        </ol>
      </section>
      <aside class="card tip">
        <h2>Совет</h2>
        Оставьте полстакана воды от пасты. Крахмал поможет соусу обволочь спагетти.
      </aside>
    </main>
    <footer>СКФУ　 /　 Мирзаханян А. Г.　 /　 ПИЖ-б-о-26-2</footer>
  </body>
</html>
~~~

[level1/css/style.css](level1/css/style.css)

~~~css
/* Явные треки рецепта */
body {
  --paper: #f9f2e6;
  --accent: #8d3821;
}
.recipe {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: auto repeat(2, minmax(80px, auto));
  grid-template-areas: 'lead lead lead' 'ingredients steps steps' 'tip tip tip';
  gap: var(--gap);
}
.lead {
  grid-area: lead;
  background: #863a27;
  color: white;
  justify-content: space-between;
}
.ingredients {
  grid-area: ingredients;
}
.steps {
  grid-column: 2 / span 2;
  grid-row: 2;
}
.tip {
  grid-area: tip;
}
li {
  margin-bottom: 0.55em;
}
@media (max-width: 670px) {
  .recipe {
    grid-template-columns: 1fr;
    grid-template-areas: 'lead' 'ingredients' 'steps' 'tip';
  }
  .steps {
    grid-area: steps;
  }
}
~~~

### 3.2. Средний уровень. Портфолио разработчика

Профиль ограничен функцией fit-content. Восемь проектов занимают по три или четыре ряда. В эксперименте с двумя карточками на ширине 900 px и gap 14 px auto-fit дал две колонки по 443 px. У auto-fill сохранились четыре трека по 214,5 px, два пустовали.

[level2/index.html](level2/index.html)

~~~html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Портфолио разработчика</title>
    <link rel="stylesheet" href="css/style.css" />
  </head>
  <body>
    <header>
      <nav>
        <a href="../index.html">← Все задания</a>
        <small>ВАРИАНТ 06　 /　 УРОВЕНЬ 02</small>
      </nav>
      <h1>Портфолио разработчика</h1>
    </header>
    <main class="portfolio">
      <aside class="card profile">
        <h2>Артем Мирзаханян</h2>
        <p>Frontend-разработчик</p>
        <div class="skills">
          <b>HTML</b>
          <b>CSS</b>
          <b>JS</b>
        </div>
      </aside>
      <section class="works">
        <h2>Проекты　/　08</h2>
        <div class="mosaic">
          <article class="card project project--tall">
            <small>01　/　Leaflet</small>
            <h3>Карта маршрутов</h3>
            <p>Поиск остановок и расчёт пересадок</p>
          </article>
          <article class="card project">
            <small>02　/　HTML</small>
            <h3>Книжный клуб</h3>
            <p>Каталог изданий</p>
          </article>
          <article class="card project">
            <small>03　/　JS</small>
            <h3>Пульс</h3>
            <p>Мониторинг узлов связи</p>
          </article>
          <article class="card project project--tall">
            <small>04　/　Grid</small>
            <h3>Архив</h3>
            <p>Галерея фотографий</p>
          </article>
          <article class="card project">
            <small>05　/　SVG</small>
            <h3>Финансы</h3>
            <p>Расходы по категориям</p>
          </article>
          <article class="card project">
            <small>06　/　API</small>
            <h3>Погода</h3>
            <p>Прогноз на пять дней</p>
          </article>
          <article class="card project project--tall">
            <small>07　/　Vue</small>
            <h3>Трекер</h3>
            <p>Планирование задач</p>
          </article>
          <article class="card project">
            <small>08　/　CSS</small>
            <h3>Афиша</h3>
            <p>События города</p>
          </article>
        </div>
      </section>
    </main>
    <footer>СКФУ　 /　 Мирзаханян А. Г.　 /　 ПИЖ-б-о-26-2</footer>
  </body>
</html>
~~~

[level2/css/style.css](level2/css/style.css)

~~~css
/* Каркас и профиль */
.portfolio {
  display: grid;
  gap: var(--gap);
  grid-template-areas: 'profile works';
  grid-template-columns: fit-content(230px) minmax(0, 1fr);
}
.profile {
  grid-area: profile;
  display: flex;
  flex-direction: column;
  align-self: start;
}
.skills {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  color: var(--accent);
}
.works {
  grid-area: works;
}
/* Плотная упаковка рядов */
.mosaic {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
  grid-auto-rows: 55px;
  gap: 14px;
  grid-auto-flow: dense;
}
.project {
  grid-row: span 3;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px;
}
.project--tall {
  grid-row: span 4;
  background: #d9e8ff;
}
.project:nth-child(3n) {
  background: #d3f1e4;
}
.project h3 {
  font-size: 1.45rem;
}
@media (max-width: 760px) {
  .portfolio {
    grid-template-areas: 'profile' 'works';
    grid-template-columns: 1fr;
  }
}
~~~

### 3.3. Продвинутый уровень. Диспетчерская энергосети

Восемь областей панели занимают три равных столбца. Первая строка объединяет все треки, во второй стоят три показателя, ниже нагрузка и журнал занимают по две колонки. При ширине до 850 px области выстраиваются в одну колонку.

[level3/index.html](level3/index.html)

~~~html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Диспетчерская энергосети</title>
    <link rel="stylesheet" href="css/style.css" />
  </head>
  <body>
    <header>
      <nav>
        <a href="../index.html">← Все задания</a>
        <small>ВАРИАНТ 06　 /　 УРОВЕНЬ 03</small>
      </nav>
      <h1>Диспетчерская энергосети</h1>
    </header>
    <main class="dispatch">
      <section class="card zone zone--0">
        <h2>Смена 02</h2>
        <b>Северный округ</b>
      </section>
      <section class="card zone zone--1">
        <h2>Подстанции</h2>
        <b>4 из 4 в сети</b>
      </section>
      <section class="card zone zone--2">
        <h2>Потребление</h2>
        <b>76 МВт</b>
      </section>
      <section class="card zone zone--3">
        <h2>Аварии</h2>
        <b>1 активная</b>
      </section>
      <section class="card zone zone--4">
        <h2>Нагрузка по узлам</h2>
        <div class="nodes">
          <div class="node">
            ПС-01　62%
            <meter aria-label="Нагрузка" max="100" value="62"></meter>
          </div>
          <div class="node">
            ПС-02　74%
            <meter aria-label="Нагрузка" max="100" value="74"></meter>
          </div>
          <div class="node">
            ПС-03　70%
            <meter aria-label="Нагрузка" max="100" value="70"></meter>
          </div>
          <div class="node">
            ПС-04　98%
            <meter aria-label="Нагрузка" max="100" value="98"></meter>
          </div>
        </div>
      </section>
      <section class="card zone zone--5">
        <h2>Резерв</h2>
        <b>24 МВт</b>
      </section>
      <section class="card zone zone--6">
        <h2>Журнал</h2>
        <b>14:02 · Ток выше порога на ПС-04</b>
      </section>
      <section class="card zone zone--7">
        <h2>Диспетчер</h2>
        <b>Бригада № 2 выехала</b>
      </section>
    </main>
    <footer>СКФУ　 /　 Мирзаханян А. Г.　 /　 ПИЖ-б-о-26-2</footer>
  </body>
</html>
~~~

[level3/css/style.css](level3/css/style.css)

~~~css
/* Три колонки, восемь областей */
.dispatch {
  display: grid;
  grid-template-columns: [west] repeat(3, minmax(0, 1fr)) [east];
  grid-template-areas: 'a a a' 'b c d' 'e e f' 'g g h';
  gap: 1em;
}
.zone {
  display: flex;
  flex-direction: column;
  padding: 1.25em;
}
.zone--0 {
  grid-area: a;
  grid-column: west/east;
  flex-direction: row;
  justify-content: space-between;
  background: #162d49;
  color: white;
}
.zone--1 {
  grid-area: b;
}
.zone--2 {
  grid-area: c;
}
.zone--3 {
  grid-area: d;
  background: #ffdcd6;
}
.zone--4 {
  grid-area: e;
}
.zone--5 {
  grid-area: f;
}
.zone--6 {
  grid-area: g;
}
.zone--7 {
  grid-area: h;
}
.zone b {
  font-size: 1.25em;
}
/* Вложенная сетка */
.nodes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  grid-auto-flow: dense;
  gap: 10px;
}
.node {
  display: grid;
  grid-template-columns: minmax(min-content, max-content);
  background: var(--paper);
  padding: 10px;
  border-radius: 10px;
}
.node:first-child,
.node:last-child {
  grid-column: span 2;
}
.node:last-child {
  accent-color: red;
}
@media (max-width: 850px) {
  .dispatch {
    grid-template-areas: 'a' 'b' 'c' 'd' 'e' 'f' 'g' 'h';
    grid-template-columns: [west] 1fr [east];
  }
  .node:first-child,
  .node:last-child {
    grid-column: auto;
  }
}
~~~

## Реализация и проверка

Проверка Nu HTML Checker не выявила ошибок разметки. Страницы проверены в Microsoft Edge.

Блок|Grid|Flexbox
---|---|---
Рецепт|Области lead, ingredients, steps, tip|Строка времени и порций
Портфолио|Профиль, мозаика и навыки|Содержимое проекта
Диспетчерская|Восемь областей и вложенные узлы|Заголовок и показатели

Линии строк|1 west — 2|2 — 3|3 — 4 east
---|---|---|---
1 — 2|a · смена|a|a
2 — 3|b · связь|c · мощность|d · аварии
3 — 4|e · узлы|e|f · резерв
4 — 5|g · журнал|g|h · бригада

Свойство|Роль
---|---
repeat и minmax|Повтор треков с заданным минимумом
grid-auto-flow dense|Заполнение промежутков
grid-column span 2|Объединение соседних треков
minmax(min-content, max-content)|Размер по содержимому узла

## Скриншоты

**Паста с томатами · 1440 px**

![Паста с томатами · 1440 px](report/screenshots/task-1-level-1440.png)

**Паста с томатами · 375 px**

![Паста с томатами · 375 px](report/screenshots/task-1-level-375.png)

**Паста с томатами · 768 px**

![Паста с томатами · 768 px](report/screenshots/task-1-level-768.png)

**Паста с томатами**

![Паста с томатами](report/screenshots/task-1-level.png)

**Портфолио разработчика · 1440 px**

![Портфолио разработчика · 1440 px](report/screenshots/task-2-level-1440.png)

**Портфолио разработчика · 375 px**

![Портфолио разработчика · 375 px](report/screenshots/task-2-level-375.png)

**Портфолио разработчика · 768 px**

![Портфолио разработчика · 768 px](report/screenshots/task-2-level-768.png)

**Портфолио разработчика**

![Портфолио разработчика](report/screenshots/task-2-level.png)

**Диспетчерская энергосети · 1440 px**

![Диспетчерская энергосети · 1440 px](report/screenshots/task-3-level-1440.png)

**Диспетчерская энергосети · 375 px**

![Диспетчерская энергосети · 375 px](report/screenshots/task-3-level-375.png)

**Диспетчерская энергосети · 768 px**

![Диспетчерская энергосети · 768 px](report/screenshots/task-3-level-768.png)

**Диспетчерская энергосети · Grid Inspector с номерами линий**

![Диспетчерская энергосети · Grid Inspector с номерами линий](report/screenshots/task-3-level-grid.png)

**Диспетчерская энергосети**

![Диспетчерская энергосети](report/screenshots/task-3-level.png)

## Вывод

Для каркаса важны общие границы строк и колонок. Внутри карточек удобнее одноосное выравнивание. Плотная упаковка использована для независимых показателей, порядок чтения основных областей остаётся последовательным.

## Ответы на контрольные вопросы

**1. Чем CSS Grid Layout отличается от Flexbox? В каких задачах применяется каждый из них?**

Grid задаёт строки и столбцы одновременно. Flexbox распределяет элементы вдоль одной оси, например пункты меню.

**2. Перечислите основные элементы сеточной модели: линия, трек, ячейка, область. Как нумеруются линии?**

Линии ограничивают треки. Пересечение двух треков даёт ячейку, прямоугольник ячеек образует область. Нумерация начинается с 1, с конца явной сетки с −1.

**3. Что означает запись grid-column: 2 / 4? Чем она отличается от grid-column: 2 / span 2?**

Запись 2 / 4 занимает два трека от второй до четвёртой линии. Запись 2 / span 2 задаёт ту же ширину числом треков.

**4. Какие свойства грид-контейнера вы знаете? Опишите различие между justify - content/align-content и justify-items/align-items.**

grid-template-columns и rows задают треки, gap задаёт интервалы. Свойства content выравнивают всю сетку, items выравнивают элементы внутри ячеек по строчной и блочной осям.

**5. Для чего используется единица fr? Как рассчитывается 1fr?**

fr делит доступный остаток после фиксированных размеров и промежутков. При 1fr 2fr первый трек получает треть, если минимальные размеры это допускают.

**6. Как работает функция minmax()? Приведите пример адаптивной сетки карточек.**

minmax задаёт нижнюю и верхнюю границы трека. repeat(auto-fit, minmax(160px, 1fr)) добавляет колонки, пока хватает места.

**7. В чём разница между auto-fill и auto-fit? Продемонстрируйте различие на примере.**

Если помещаются четыре колонки, а карточек две, auto-fill сохраняет две пустые. auto-fit схлопывает их, освобождая место для карточек.

**8. Как задать макет через grid-template-areas? Почему область должна быть прямоугольной?**

Каждая строка grid-template-areas содержит имена ячеек. Одно имя должно задавать прямоугольник, иначе браузер отклонит декларацию.

**9. Что такое именованные линии? Для чего они полезны в сложных сетках?**

Линии называют в квадратных скобках. В правиле grid-column: west / east края сохраняют смысл при добавлении трека.

**10. Как действует grid-auto-flow: dense и в каких случаях его применение оправдано?**

dense заполняет ранние свободные ячейки более поздними элементами. Подходит для независимых плиток, но может нарушить визуальную последовательность.

**11. Как проверить корректность сетки с помощью Grid Inspector в браузере?**

В Elements нажимают значок grid, включают номера линий и сравнивают границы треков со схемой при разных размерах окна.

**12. Какие правила оформления CSS-кода и требования к цветовой подсветке кода применяются при оформлении отчёта?**

Используют единое форматирование, БЭМ и тематические комментарии. В Markdown у блока кода указывают язык css либо html для подсветки.

## Запуск

Откройте index.html в корне папки lab6_inf и выберите уровень. Все ресурсы подключены локально.
