# Самостоятельная работа № 3. Работа с препроцессорами (Sass/Less) и БЭМ

СКФУ · Институт перспективной инженерии  
Департамент цифровых, робототехнических систем и электроники  
Дисциплина «Информационные технологии и программирование»  
Мирзаханян Артем Геннадьевич · ПИЖ-б-о-26-2  
Проверила к.п.н., доцент Альбекова З. М.  
Ставрополь, 2026 · Вариант 6 · три уровня

https://github.com/artemm25/html_labs/tree/main/sr3_inf

## Цель работы

Освоить препроцессоры CSS на примере Sass (SCSS) и Less: изучить механизм компиляции препроцессорного кода в CSS, научиться применять переменные, вложенность правил, партиалы и директивы импорта, миксины и функции, математические и цветовые операции; освоить методологию БЭМ (блок - элемент - модификатор) как способ именования классов и организации структуры стилей; научиться использовать современный инструмент сборки Vite для автоматической компиляции SCSS и организации файловой структуры проекта; закрепить навыки адаптивной вёрстки, оформления кода в соответствии со стилевыми стандартами (Prettier, Stylelint) и работы с Git при размещении проекта в удалённом репозитории GitVerse/GitFlic.

## Задания варианта 6

1. [Ресурсы микроконтроллера](level1/index.html) — Память, загрузка ядра и периферия представлены карточками. Вложенная запись с амперсандом формирует отдельные классы. Миксин raised добавляет тень.
2. [Диспетчер энергосети](level2/index.html) — Для панели подстанций цвет и подпись статуса берутся из карты. Миксин from расширяет сетку до трёх колонок. Компактные и расширенные карточки используют один базовый класс.
3. [Управление микросетью](level3/index.html) — В микросети при потреблении 81 кВт и генерации 58 кВт для баланса требуется 23 кВт из внешней сети. Тема задаётся при первом подключении модуля токенов. Шесть состояний генерируются одним циклом.

## Теоретические сведения

Препроцессор преобразует набор модулей в таблицу стилей. Переменные определяют повторяющиеся значения, функции возвращают вычисленные размеры, миксины раскрываются в декларации. В БЭМ блок задаёт независимый компонент, элемент описывает его часть, модификатор дополняет базовое оформление. Например, &__value внутри .card превращается в .card__value.

## Ход выполнения

[Начальная страница](index.html) открывает все задания. В каждом каталоге level1, level2 или level3 находится index.html и внешняя таблица css/style.css.

У каждого уровня свой каталог scss. Из корня работы выполнены npm run format, npm run lint и npm run build. Скомпилированный CSS уже включён в проект.

### 3.1. Базовый уровень. Ресурсы микроконтроллера

Память, загрузка ядра и периферия представлены карточками. Вложенная запись с амперсандом формирует отдельные классы. Миксин raised добавляет тень.

[level1/css/style.css](level1/css/style.css)

~~~css
.card {
  box-shadow: 0 6px 15px rgba(8, 42, 68, 0.0784313725);
  background: white;
  border-radius: 16px;
  padding: 16px;
}
.card__value {
  color: #195790;
  font-size: 2rem;
  font-weight: bold;
}
.card--compact {
  padding: 1rem;
}
.card--expanded {
  border-top: 4px solid #195790;
  padding: 1.25rem;
}


~~~

[level1/scss/main.scss](level1/scss/main.scss)

~~~scss
@use "abstracts/tokens" with (
  $brand: #195790
);
@use "abstracts/functions";
@use "abstracts/mixins";
@use "base/reset";
@use "base/type";
@use "layout/frame";
@use "layout/board";
@use "components/card";
@use "components/status";
@use "components/meter";
~~~

[level1/scss/abstracts/_functions.scss](level1/scss/abstracts/_functions.scss)

~~~scss
@use "sass:math";

@function rem($px) {
  @return math.div($px, 16) * 1rem;
}

@function foreground($dark) {
  @if $dark {
    @return white;
  }

  @return #102844;
}
~~~

[level1/scss/abstracts/_mixins.scss](level1/scss/abstracts/_mixins.scss)

~~~scss
@use "tokens" as t;

@mixin raised {
  box-shadow: 0 6px 15px #082a4414;
}

@mixin grid($count: 1) {
  display: grid;
  grid-template-columns: repeat($count, minmax(0, 1fr));
  gap: t.$gap;
}

@mixin from($point: t.$break) {
  @media (width >= $point) {
    @content;
  }
}

@mixin until($point: t.$break) {
  @media (width < $point) {
    @content;
  }
}
~~~

[level1/scss/abstracts/_tokens.scss](level1/scss/abstracts/_tokens.scss)

~~~scss
$brand: #095e56 !default;
$gap: 16px;
$radius: 16px;
$font: arial, sans-serif;
$size: 16px;
$break: 768px;
$states: (
  ok: (
    #146342,
    "Норма",
  ),
  warn: (
    #814409,
    "Внимание",
  ),
  fault: (
    #972738,
    "Авария",
  ),
  idle: (
    #485266,
    "Ожидание",
  ),
  charge: (
    #564798,
    "Заряд",
  ),
  online: (
    #175daf,
    "В сети",
  ),
);
~~~

[level1/scss/base/_reset.scss](level1/scss/base/_reset.scss)

~~~scss
* {
  box-sizing: border-box;
}
~~~

[level1/scss/base/_type.scss](level1/scss/base/_type.scss)

~~~scss
@use "../abstracts/tokens" as t;
@use "../abstracts/functions" as f;

body {
  background: #edf3fa;
  color: f.foreground(false);
  font: t.$size t.$font;
  margin: 0;
}

h1 {
  font-size: clamp(2rem, 4vw, f.rem(54));
}

a {
  color: t.$brand;
}
~~~

[level1/scss/components/_card.scss](level1/scss/components/_card.scss)

~~~scss
@use "../abstracts/tokens" as t;
@use "../abstracts/mixins" as m;
@use "../abstracts/functions" as f;

.card {
  @include m.raised;

  background: white;
  border-radius: t.$radius;
  padding: t.$gap;

  &__value {
    color: t.$brand;
    font-size: f.rem(32);
    font-weight: bold;
  }

  &--compact {
    padding: 1rem;
  }

  &--expanded {
    border-top: 4px solid t.$brand;
    padding: 1.25rem;
  }
}
~~~

[level1/scss/components/_meter.scss](level1/scss/components/_meter.scss)

~~~scss
@use "../abstracts/tokens" as t;

.meter {
  width: 100%;
  margin: 1rem 0;
  accent-color: t.$brand;
}
~~~

[level1/scss/components/_status.scss](level1/scss/components/_status.scss)

~~~scss
@use "sass:list";
@use "../abstracts/tokens" as t;
@use "../abstracts/functions" as f;

.status {
  display: inline-block;
  padding: 0.5rem 0.75rem;
  border-radius: t.$radius;
  color: f.foreground(true);
}

@each $key, $pair in t.$states {
  .status--#{$key} {
    background: list.nth($pair, 1);

    &::before {
      content: list.nth($pair, 2);
    }
  }
}
~~~

[level1/scss/layout/_board.scss](level1/scss/layout/_board.scss)

~~~scss
@use "../abstracts/mixins" as m;

.board {
  @include m.grid;

  @include m.from {
    @include m.grid(3);
  }
}
~~~

[level1/scss/layout/_frame.scss](level1/scss/layout/_frame.scss)

~~~scss
@use "../abstracts/mixins" as m;

header,
main,
footer {
  margin: 2rem auto;
  width: min(92%, 1100px);
}

nav {
  display: flex;
  gap: 1rem;

  @include m.until {
    flex-direction: column;
  }
}
~~~

### 3.2. Средний уровень. Диспетчер энергосети

Для панели подстанций цвет и подпись статуса берутся из карты. Миксин from расширяет сетку до трёх колонок. Компактные и расширенные карточки используют один базовый класс.

[level2/css/style.css](level2/css/style.css)

~~~css
.card {
  box-shadow: 0 6px 15px rgba(8, 42, 68, 0.0784313725);
  background: white;
  border-radius: 16px;
  padding: 16px;
}
.card__value {
  color: #096455;
  font-size: 2rem;
  font-weight: bold;
}
.card--compact {
  padding: 1rem;
}
.card--expanded {
  border-top: 4px solid #096455;
  padding: 1.25rem;
}


~~~

[level2/scss/main.scss](level2/scss/main.scss)

~~~scss
@use "abstracts/tokens" with (
  $brand: #096455
);
@use "abstracts/functions";
@use "abstracts/mixins";
@use "base/reset";
@use "base/type";
@use "layout/frame";
@use "layout/board";
@use "components/card";
@use "components/status";
@use "components/meter";
~~~

Файл [level2/scss/abstracts/_functions.scss](level2/scss/abstracts/_functions.scss) совпадает с level1/scss/abstracts/_functions.scss.

Файл [level2/scss/abstracts/_mixins.scss](level2/scss/abstracts/_mixins.scss) совпадает с level1/scss/abstracts/_mixins.scss.

Файл [level2/scss/abstracts/_tokens.scss](level2/scss/abstracts/_tokens.scss) совпадает с level1/scss/abstracts/_tokens.scss.

Файл [level2/scss/base/_reset.scss](level2/scss/base/_reset.scss) совпадает с level1/scss/base/_reset.scss.

Файл [level2/scss/base/_type.scss](level2/scss/base/_type.scss) совпадает с level1/scss/base/_type.scss.

Файл [level2/scss/components/_card.scss](level2/scss/components/_card.scss) совпадает с level1/scss/components/_card.scss.

Файл [level2/scss/components/_meter.scss](level2/scss/components/_meter.scss) совпадает с level1/scss/components/_meter.scss.

Файл [level2/scss/components/_status.scss](level2/scss/components/_status.scss) совпадает с level1/scss/components/_status.scss.

Файл [level2/scss/layout/_board.scss](level2/scss/layout/_board.scss) совпадает с level1/scss/layout/_board.scss.

Файл [level2/scss/layout/_frame.scss](level2/scss/layout/_frame.scss) совпадает с level1/scss/layout/_frame.scss.

### 3.3. Продвинутый уровень. Управление микросетью

В микросети при потреблении 81 кВт и генерации 58 кВт для баланса требуется 23 кВт из внешней сети. Тема задаётся при первом подключении модуля токенов. Шесть состояний генерируются одним циклом.

[level3/css/style.css](level3/css/style.css)

~~~css
.card {
  box-shadow: 0 6px 15px rgba(8, 42, 68, 0.0784313725);
  background: white;
  border-radius: 16px;
  padding: 16px;
}
.card__value {
  color: #673793;
  font-size: 2rem;
  font-weight: bold;
}
.card--compact {
  padding: 1rem;
}
.card--expanded {
  border-top: 4px solid #673793;
  padding: 1.25rem;
}


~~~

[level3/scss/main.scss](level3/scss/main.scss)

~~~scss
@use "abstracts/tokens" with (
  $brand: #673793
);
@use "abstracts/functions";
@use "abstracts/mixins";
@use "base/reset";
@use "base/type";
@use "layout/frame";
@use "layout/board";
@use "components/card";
@use "components/status";
@use "components/meter";
~~~

Файл [level3/scss/abstracts/_functions.scss](level3/scss/abstracts/_functions.scss) совпадает с level1/scss/abstracts/_functions.scss.

Файл [level3/scss/abstracts/_mixins.scss](level3/scss/abstracts/_mixins.scss) совпадает с level1/scss/abstracts/_mixins.scss.

Файл [level3/scss/abstracts/_tokens.scss](level3/scss/abstracts/_tokens.scss) совпадает с level1/scss/abstracts/_tokens.scss.

Файл [level3/scss/base/_reset.scss](level3/scss/base/_reset.scss) совпадает с level1/scss/base/_reset.scss.

Файл [level3/scss/base/_type.scss](level3/scss/base/_type.scss) совпадает с level1/scss/base/_type.scss.

Файл [level3/scss/components/_card.scss](level3/scss/components/_card.scss) совпадает с level1/scss/components/_card.scss.

Файл [level3/scss/components/_meter.scss](level3/scss/components/_meter.scss) совпадает с level1/scss/components/_meter.scss.

Файл [level3/scss/components/_status.scss](level3/scss/components/_status.scss) совпадает с level1/scss/components/_status.scss.

Файл [level3/scss/layout/_board.scss](level3/scss/layout/_board.scss) совпадает с level1/scss/layout/_board.scss.

Файл [level3/scss/layout/_frame.scss](level3/scss/layout/_frame.scss) совпадает с level1/scss/layout/_frame.scss.

## Реализация и проверка

Проверка Nu HTML Checker не выявила ошибок разметки. Страницы проверены в Microsoft Edge.

Токен|Значение|Назначение
---|---|---
$brand|#095e56 по умолчанию|Цвет ссылок и значений
$size, $font|16px, Arial|Типографика
$gap, $radius|16px, 16px|Отступ и радиус
$break|768px|Переход к трём колонкам
$states|ok, warn, fault, idle, charge, online|Палитра и текст статусов

Файл в scss|Содержимое
---|---
abstracts/_tokens.scss|Переменные и карта состояний
abstracts/_functions.scss|Функции rem и foreground
abstracts/_mixins.scss|raised без параметров, grid с числом колонок, from и until с @content
base/_reset.scss|Модель border-box
base/_type.scss|Основной шрифт и заголовки
layout/_frame.scss|Контейнер и меню
layout/_board.scss|Сетка карточек
components/_card.scss|Вложенность и модификаторы
components/_status.scss|Цикл @each и подписи
components/_meter.scss|Шкала загрузки
main.scss|Настройка темы и подключение слоёв

Блок|Элементы|Модификаторы
---|---|---
card|card__value|card--compact, card--expanded
status|Текст через ::before|status--ok, status--warn, status--fault и ещё три состояния
board|Самостоятельные блоки card|Нет

Параметр|Sass|Less
---|---|---
Переменные|$brand|@brand
Модули|@use с пространством имён|@import
Миксины|@mixin и @include|Вызов параметрического правила
Перебор|@each по карте|each по списку
Сборка|Dart Sass|lessc

## Скриншоты

**Ресурсы микроконтроллера · 1440 px**

![Ресурсы микроконтроллера · 1440 px](report/screenshots/task-1-level-1440.png)

**Ресурсы микроконтроллера · 375 px**

![Ресурсы микроконтроллера · 375 px](report/screenshots/task-1-level-375.png)

**Ресурсы микроконтроллера · 768 px**

![Ресурсы микроконтроллера · 768 px](report/screenshots/task-1-level-768.png)

**Ресурсы микроконтроллера**

![Ресурсы микроконтроллера](report/screenshots/task-1-level.png)

**Диспетчер энергосети · 1440 px**

![Диспетчер энергосети · 1440 px](report/screenshots/task-2-level-1440.png)

**Диспетчер энергосети · 375 px**

![Диспетчер энергосети · 375 px](report/screenshots/task-2-level-375.png)

**Диспетчер энергосети · 768 px**

![Диспетчер энергосети · 768 px](report/screenshots/task-2-level-768.png)

**Диспетчер энергосети**

![Диспетчер энергосети](report/screenshots/task-2-level.png)

**Управление микросетью · 1440 px**

![Управление микросетью · 1440 px](report/screenshots/task-3-level-1440.png)

**Управление микросетью · 375 px**

![Управление микросетью · 375 px](report/screenshots/task-3-level-375.png)

**Управление микросетью · 768 px**

![Управление микросетью · 768 px](report/screenshots/task-3-level-768.png)

**Управление микросетью · Дерево элементов Edge DevTools**

![Управление микросетью · Дерево элементов Edge DevTools](report/screenshots/task-3-level-devtools.png)

**Управление микросетью**

![Управление микросетью](report/screenshots/task-3-level.png)

## Вывод

Карту статусов удобно расширять без копирования селекторов. Выбран Dart Sass, поскольку @use изолирует имена и позволяет задать цвет до сборки. Stylelint проверил все три дерева SCSS, Prettier применён при форматировании. Компиляция выполнена без предупреждений.

## Ответы на контрольные вопросы

**1. Что такое препроцессор CSS и на каком этапе он применяется? Почему браузер не может исполнить SCSS напрямую?**

Препроцессор преобразует исходные правила в CSS при сборке. Браузер загружает результат компиляции.

**2. Перечислите основные возможности Sass, отсутствующие в чистом CSS. Какую проблему решает каждая из них?**

SCSS даёт параметризованные миксины, карты, циклы, модули и вычисляемые функции. Вложенность доступна и в современном CSS.

**3. Чем отличаются переменные SCSS ($var) от пользовательских свойств CSS (-- var)? В каких случаях предпочтителен каждый подход?**

$brand подставляется при сборке. Значение var(--brand) зависит от каскада и меняется без перекомпиляции.

**4. Что такое партиал? Почему имя файла начинается с подчёркивания и в какой CSS-файл он попадает после компиляции?**

Партиал хранит часть модуля. Подчёркивание в _card.scss исключает самостоятельный вывод файла при сборке каталога.

**5. Чем отличаются директивы @use и @import в Sass? Какая из них рекомендуется и почему?**

@use загружает модуль один раз и изолирует имена. Устаревший Sass @import смешивает глобальные имена и может дублировать CSS.

**6. Как работает символ & во вложенных правилах? Приведите пример для элемента, модификатора и псевдокласса.**

В правиле .card запись &__value раскрывается в .card__value. Получается один класс без зависимости от структуры DOM.

**7. Почему глубина вложенности ограничивается тремя уровнями? Какие последствия влечёт излишняя вложенность?**

Глубокую вложенность трудно читать, она часто повышает специфичность. Лимит 3 оставляет место для состояния и медиазапроса.

**8. Сформулируйте принципы методологии БЭМ. Что такое блок, элемент и модификатор?**

Блок самостоятелен, элемент принадлежит блоку, модификатор задаёт вариант. Примером служат card, card__value и card--compact.

**9. Почему модификатор не применяется без базового класса? Приведите корректную и некорректную запись атрибута class.**

Модификатор содержит только отличия. Без card пропадут общая рамка, фон и скругления.

**10. Чем миксин отличается от функции? В каких случаях используется @content?**

Миксин вставляет набор деклараций через @include. Функция возвращает значение через @return, например размер в rem.

**11. Как создать миксин для медиазапроса в подходе Mobile First и как-в подходе Desktop First?**

В @mixin from($point) помещают @media (min-width: $point) с @content. Через @include from(768px) передают правила планшета.

**12. Какие функции Sass считаются устаревшими и чем их рекомендуется заменять? Приведите пример color.adjust().**

Вместо глобальных lighten и darken применяют color.adjust или color.scale. Для деления чисел предусмотрена math.div.

**13. Что такое карта ($map) в Sass и как с её помощью сгенерировать классы состояний циклом @each?**

Карта хранит пары ключ–значение. В @each ключ подставляется в имя status--…, а пара значений задаёт цвет и подпись.

**14. Как настроить компиляцию SCSS в Vite? Какие зависимости необходимы и где указывается импорт стилей?**

В проекте Vite устанавливают sass как dev-зависимость и импортируют main.scss в точке входа. Здесь те же файлы напрямую собирает Dart Sass.

**15. Какие правила Stylelint обеспечивают соблюдение БЭМ и ограничение вложенности? Как запустить проверку?**

selector-class-pattern задаёт регулярное выражение для классов, max-nesting-depth ограничивает вложенность. Стандартный набор проверяет синтаксис SCSS.

**16. Сравните Sass и Less по пяти параметрам. В каком случае имеет смысл выбрать Less?**

Sass использует $, @use, @mixin, @function и @each. В Less им соответствуют @, @import, параметрические правила, встроенные вычисления и each. Для существующей базы Less удобно сохранить её сборку.

**17. Как в SCSS организовать переопределение темы с помощью переменных с флагом !default?**

Переменную объявляют с !default. При первом @use передают with ($brand: #673793), и последующие модули используют это значение.

**18. Какие ошибки при работе с препроцессорами наиболее часть встречаются в студенческих проектах и как их избежать?**

Частые ошибки связаны с путями, циклическими зависимостями и пропуском пространства имён. Помогают отдельный слой токенов, линтер и чистая сборка.

## Запуск

Откройте index.html в корне папки sr3_inf и выберите уровень. Все ресурсы подключены локально. Для повторной сборки установите Node.js и выполните npm install, npm run lint и npm run build из каталога работы.
