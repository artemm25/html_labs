# Лабораторная работа № 8. Макетирование и адаптивность: Flexbox, Grid и Mobile First

СКФУ · Институт перспективной инженерии  
Департамент цифровых, робототехнических систем и электроники  
Дисциплина «Информационные технологии и программирование»  
Мирзаханян Артем Геннадьевич · ПИЖ-б-о-26-2  
Проверила к.п.н., доцент Альбекова З. М.  
Ставрополь, 2026 · Вариант 6 · три уровня

https://github.com/artemm25/html_labs/tree/main/lab8_inf

## Цель работы

Закрепить и систематизировать навыки создания сложных макетов веб-приложений с использованием Flexbox и CSS Grid, освоить принципы адаптивной вёрстки (Mobile First) и методологию БЭМ, а также подготовить готовый семантический и адаптивный каркас интерфейса для его дальнейшего «оживления» средствами JavaScript в следующей лабораторной работе.

## Задания варианта 6

1. [Каталог книг](level1/index.html) — Каталог содержит шесть книг с собственными SVG-обложками. Сетка auto-fill вычисляет число колонок по доступной ширине. Flexbox выравнивает обложку, название и автора в каждой карточке.
2. [Сообщения](level2/index.html) — В мессенджере области list и chat образуют двухколоночный каркас. На телефоне список скрывается. Реплики своей стороны прижимаются к правому краю с помощью align-self.
3. [Умный дом](level3/index.html) — В умном доме комнаты образуют неодинаковые плитки. Внутри каждой комнаты список расположен вертикально. Строки устройств разделены на название и выключатель. Ночная тема и анимация работают без JavaScript.

## Теоретические сведения

Flexbox располагает элементы вдоль одной основной оси. CSS Grid согласует строки и столбцы. При Mobile First базовая разметка рассчитана на узкое окно и дополняется медиазапросами min-width. Классы БЭМ отделяют блок от его элементов и модификаторов. Поэтому изменение ширины области чата не требует менять правила для текста сообщения.

## Ход выполнения

[Начальная страница](index.html) открывает все задания. В каждом каталоге level1, level2 или level3 находится index.html и внешняя таблица css/style.css.

### 3.1. Базовый уровень. Каталог книг

Каталог содержит шесть книг с собственными SVG-обложками. Сетка auto-fill вычисляет число колонок по доступной ширине. Flexbox выравнивает обложку, название и автора в каждой карточке.

[level1/index.html](level1/index.html)

~~~html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Каталог книг</title>
    <link rel="stylesheet" href="css/style.css" />
  </head>
  <body>
    <header>
      <nav>
        <a href="../index.html">← Все задания</a>
        <small>ВАРИАНТ 06　 /　 УРОВЕНЬ 01</small>
      </nav>
      <h1>Каталог книг</h1>
    </header>
    <main class="catalog">
      <article class="card book">
        <img class="book__cover" src="img/book-0.svg" alt="Обложка книги «Отцы и дети»" />
        <h2>Отцы и дети</h2>
        И. Тургенев
      </article>
      <article class="card book">
        <img class="book__cover" src="img/book-1.svg" alt="Обложка книги «Дубровский»" />
        <h2>Дубровский</h2>
        А. Пушкин
      </article>
      <article class="card book">
        <img class="book__cover" src="img/book-2.svg" alt="Обложка книги «Обломов»" />
        <h2>Обломов</h2>
        И. Гончаров
      </article>
      <article class="card book">
        <img
          class="book__cover"
          src="img/book-3.svg"
          alt="Обложка книги «Вишнёвый сад»"
        />
        <h2>Вишнёвый сад</h2>
        А. Чехов
      </article>
      <article class="card book">
        <img class="book__cover" src="img/book-4.svg" alt="Обложка книги «Идиот»" />
        <h2>Идиот</h2>
        Ф. Достоевский
      </article>
      <article class="card book">
        <img class="book__cover" src="img/book-5.svg" alt="Обложка книги «Воскресение»" />
        <h2>Воскресение</h2>
        Л. Толстой
      </article>
    </main>
    <footer>СКФУ　 /　 Мирзаханян А. Г.　 /　 ПИЖ-б-о-26-2</footer>
  </body>
</html>
~~~

[level1/css/style.css](level1/css/style.css)

~~~css
/* auto-fill оставляет свободные колонки */
.catalog {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 170px), 1fr));
}
.book {
  display: flex;
  flex-direction: column;
  padding: 12px;
}
.book__cover {
  width: 100%;
  margin-bottom: 14px;
  border-radius: 6px;
}
body {
  --paper: #f3efe7;
}
@media (min-width: 768px) {
  .catalog {
    gap: 20px;
  }
}
@media (min-width: 1024px) {
  .catalog {
    gap: 24px;
  }
  .book {
    padding: 16px;
  }
}
~~~

### 3.2. Средний уровень. Сообщения

В мессенджере области list и chat образуют двухколоночный каркас. На телефоне список скрывается. Реплики своей стороны прижимаются к правому краю с помощью align-self.

[level2/index.html](level2/index.html)

~~~html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Сообщения</title>
    <link rel="stylesheet" href="css/style.css" />
  </head>
  <body>
    <header>
      <nav>
        <a href="../index.html">← Все задания</a>
        <small>ВАРИАНТ 06　 /　 УРОВЕНЬ 02</small>
      </nav>
      <h1>Сообщения</h1>
    </header>
    <main class="messenger">
      <aside class="card contacts">
        <h2>Чаты</h2>
        <nav>
          <b>Команда сайта</b>
          <span>Учебная группа</span>
          <span>Дизайн</span>
        </nav>
      </aside>
      <section class="card chat">
        <h2>Команда сайта</h2>
        <p class="chat__bubble">
          Анна · 12:03
          <br />
          Как выглядит каталог на планшете?
        </p>
        <p class="chat__bubble chat__bubble--mine">
          12:05
          <br />
          Три колонки. Обложки теперь одного размера.
        </p>
        <p class="chat__bubble">
          Анна · 12:06
          <br />
          Отлично, добавлю в макет.
        </p>
        <span class="tag">Просмотр переписки</span>
      </section>
    </main>
    <footer>СКФУ　 /　 Мирзаханян А. Г.　 /　 ПИЖ-б-о-26-2</footer>
  </body>
</html>
~~~

[level2/css/style.css](level2/css/style.css)

~~~css
/* На телефоне читаем только открытый чат */
.messenger {
  display: grid;
  grid-template-areas: 'chat';
  gap: 16px;
}
.contacts {
  display: none;
  grid-area: list;
}
.contacts nav,
.chat {
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  gap: 16px;
}
.chat {
  grid-area: chat;
}
.chat__bubble {
  background: var(--paper);
  padding: 1em;
  border-radius: 15px;
  max-width: 85%;
}
.chat__bubble--mine {
  align-self: flex-end;
  background: var(--accent);
  color: white;
}
@media (min-width: 768px) {
  .contacts {
    display: block;
  }
  .messenger {
    grid-template-areas: 'list chat';
    grid-template-columns: 220px 1fr;
  }
}
@media (min-width: 1024px) {
  .messenger {
    grid-template-columns: 300px 1fr;
  }
}
~~~

### 3.3. Продвинутый уровень. Умный дом

В умном доме комнаты образуют неодинаковые плитки. Внутри каждой комнаты список расположен вертикально. Строки устройств разделены на название и выключатель. Ночная тема и анимация работают без JavaScript.

[level3/index.html](level3/index.html)

~~~html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Умный дом</title>
    <link rel="stylesheet" href="css/style.css" />
  </head>
  <body>
    <header>
      <nav>
        <a href="../index.html">← Все задания</a>
        <small>ВАРИАНТ 06　 /　 УРОВЕНЬ 03</small>
      </nav>
      <h1>Умный дом</h1>
    </header>
    <main class="stack">
      <label class="row">
        <input type="checkbox" id="night" />
        Ночная тема
      </label>
      <div class="rooms">
        <section class="card room">
          <h2>Гостиная</h2>
          <label class="room__device">
            Торшер
            <input type="checkbox" checked />
          </label>
          <label class="room__device">
            Телевизор
            <input type="checkbox" />
          </label>
        </section>
        <section class="card room">
          <h2>Кухня</h2>
          <label class="room__device">
            Подсветка
            <input type="checkbox" checked />
          </label>
          <label class="room__device">
            Вытяжка
            <input type="checkbox" />
          </label>
        </section>
        <section class="card room">
          <h2>Спальня</h2>
          <label class="room__device">
            Бра
            <input type="checkbox" checked />
          </label>
          <label class="room__device">
            Увлажнитель
            <input type="checkbox" />
          </label>
        </section>
        <section class="card room">
          <h2>Прихожая</h2>
          <label class="room__device">
            Свет
            <input type="checkbox" checked />
          </label>
          <label class="room__device">
            Тёплый пол
            <input type="checkbox" />
          </label>
        </section>
      </div>
    </main>
    <footer>СКФУ　 /　 Мирзаханян А. Г.　 /　 ПИЖ-б-о-26-2</footer>
  </body>
</html>
~~~

[level3/css/style.css](level3/css/style.css)

~~~css
/* Темы переключаются средствами CSS */
body:has(#night:checked) {
  --card: #21354e;
  --paper: #101d31;
  --ink: white;
  --muted: #cad7ec;
  --accent: #80eed5;
  --line: #4b6580;
}
.rooms {
  display: grid;
  gap: 18px;
}
.room {
  display: flex;
  flex-direction: column;
  gap: 1em;
  animation: appear 0.5s ease-out;
}
.room__device {
  display: grid;
  grid-template-columns: minmax(min-content, 1fr) max-content;
  align-items: center;
  border-top: 1px solid var(--line);
  padding-top: 1em;
}
input {
  width: 22px;
  height: 22px;
  accent-color: #147868;
}
@keyframes appear {
  from {
    transform: translateY(12px);
    opacity: 0;
  }
}
@media (min-width: 768px) {
  .rooms {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1024px) {
  .rooms {
    grid-template-columns: 2fr 1fr 1fr;
  }
  .room:first-child {
    grid-row: span 2;
  }
  .room:last-child {
    grid-column: span 2;
  }
}
@media (prefers-reduced-motion: reduce) {
  .room {
    animation: none;
  }
}
~~~

## Реализация и проверка

Проверка Nu HTML Checker не выявила ошибок разметки. Страницы проверены в Microsoft Edge.

Приём|Реализация
---|---
Grid|Области мессенджера и сетка комнат
Flexbox|Реплики и содержимое карточек
БЭМ|book__cover, chat__bubble--mine, room__device
Mobile First|Базовые стили, затем min-width

## Скриншоты

**Каталог книг · 1440 px**

![Каталог книг · 1440 px](report/screenshots/task-1-level-1440.png)

**Каталог книг · 375 px**

![Каталог книг · 375 px](report/screenshots/task-1-level-375.png)

**Каталог книг · 768 px**

![Каталог книг · 768 px](report/screenshots/task-1-level-768.png)

**Каталог книг**

![Каталог книг](report/screenshots/task-1-level.png)

**Сообщения · 1440 px**

![Сообщения · 1440 px](report/screenshots/task-2-level-1440.png)

**Сообщения · 375 px**

![Сообщения · 375 px](report/screenshots/task-2-level-375.png)

**Сообщения · 768 px**

![Сообщения · 768 px](report/screenshots/task-2-level-768.png)

**Сообщения**

![Сообщения](report/screenshots/task-2-level.png)

**Умный дом · 1440 px**

![Умный дом · 1440 px](report/screenshots/task-3-level-1440.png)

**Умный дом · 375 px**

![Умный дом · 375 px](report/screenshots/task-3-level-375.png)

**Умный дом · 768 px**

![Умный дом · 768 px](report/screenshots/task-3-level-768.png)

**Умный дом**

![Умный дом](report/screenshots/task-3-level.png)

## Вывод

Базовая одноколоночная разметка позволяет прочитать содержимое на телефоне. При 768 и 1024 px добавляются колонки. Важным оказалось ограничить минимальную ширину карточки шириной контейнера, чтобы избежать прокрутки всей страницы.

## Ответы на контрольные вопросы

**1. В чём разница между Flexbox и CSS Grid? Когда что использовать?**

Flexbox распределяет элементы по основной оси. Grid задаёт взаимное расположение рядов и колонок. В мессенджере сетка делит экран, Flexbox размещает реплики.

**2. Что такое grid-template-areas и в чём удобство этого подхода?**

grid-template-areas задаёт схему строками имён, а grid-area связывает с ней компоненты. На телефоне схему можно заменить без изменения HTML.

**3. Что означает единица измерения fr в CSS Grid?**

fr обозначает долю свободного места. Значения 2fr 1fr делят остаток в пропорции два к одному.

**4. В чём суть подхода Mobile First? Почему он предпочтительнее?**

Базовые стили работают на телефоне. При росте ширины постепенно добавляются колонки, что сохраняет логичный порядок чтения.

**5. Чем отличаются min-width и max-width в медиазапросах?**

min-width срабатывает на границе и выше, max-width на границе и ниже. При равной специфичности важен порядок правил.

**6. Что такое методология БЭМ? Расшифруйте понятия Блок, Элемент, Модификатор.**

Блок — самостоятельная часть интерфейса, элемент — её составная часть, модификатор — вариант оформления или состояния.

**7. Как в БЭМ именуются элементы и модификаторы? Приведите пример.**

В принятой схеме элемент пишется через два подчёркивания, например chat__bubble. Модификатор добавляется через два дефиса, например chat__bubble--mine.

**8. Как работает функция clamp() в CSS?**

clamp выбирает предпочтительное значение между нижней и верхней границами. Пример для заголовка — clamp(2em, 4vw, 3.8em).

**9. Для чего используется свойство box-sizing: border-box? #17**

При border-box ширина включает внутренние отступы и границы, поэтому карточка укладывается в расчётный трек.

**10. Как выровнять элементы по центру с помощью Flexbox?**

Задают display: flex, justify-content: center и align-items: center. Для вертикального центрирования нужна свободная высота.

**11. Как работает свойство flex-grow и flex-shrink?**

flex-grow распределяет избыток. flex-shrink вместе с базовыми размерами определяет, как компенсируется нехватка места.

**12. Как создать адаптивную галерею с помощью repeat() и minmax()?**

Правило repeat(auto-fill, minmax(170px, 1fr)) формирует столько колонок, сколько помещается, и равномерно распределяет остаток.

**13. Что такое auto-fit и auto-fill? В чём их разница?**

auto-fill сохраняет незаполненные треки. auto-fit схлопывает пустые треки после размещения элементов.

**14. Зачем нужен мета-тег viewport и как он влияет на адаптивность?**

viewport с width=device-width и initial-scale=1 привязывает CSS-ширину к устройству и задаёт начальный масштаб.

**15. Как прижать элемент к низу контейнера с помощью Flexbox?**

В контейнере с flex-direction: column элемент с margin-top: auto забирает свободное пространство сверху и прижимается вниз.

## Запуск

Откройте index.html в корне папки lab8_inf и выберите уровень. Все ресурсы подключены локально.
