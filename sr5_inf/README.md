# Самостоятельная работа № 5. Адаптивная вёрстка и медиазапросы

СКФУ · Институт перспективной инженерии  
Департамент цифровых, робототехнических систем и электроники  
Дисциплина «Информационные технологии и программирование»  
Мирзаханян Артем Геннадьевич · ПИЖ-б-о-26-2  
Проверила к.п.н., доцент Альбекова З. М.  
Ставрополь, 2026 · Вариант 6 · три уровня

https://github.com/artemm25/html_labs/tree/main/sr5_inf

## Цель работы

Освоить принципы адаптивной вёрстки веб-интерфейсов: научиться применять относительные единицы измерения (em, rem, %, vw, vh) вместо фиксированных пикселей, строить адаптивные макеты на основе медиазапросов с использованием подходов Mobile First и Desktop First, применять CSS-функции calc(), clamp(), min(), max() для гибкого расчёта размеров и отступов, а также проверять корректность отображения интерфейса на разрешениях 320, 768, 1024 и 1920 px. Закрепить навыки соблюдения стилевых стандартов оформления кода и работы с системой контроля версий Git.

## Задания варианта 6

1. [Занятия и аудитории](level1/index.html) — Расписание переходит от одной колонки к двум при 768 px. Отступ между днями ограничен снизу и сверху, поэтому сохраняется при узком окне.
2. [Мониторинг серверов](level2/index.html) — В панели серверов карточки отделены от журнала. Обе версии доступны по ссылкам Mobile First и Desktop First. В узком окне навигация становится вертикальной.
3. [Энергосеть города](level3/index.html) — Трёхколоночная панель подстанций упрощается до двух и одной колонки. Широкая таблица прокручивается внутри контейнера. Выполнены проверки в портретной и альбомной ориентации. Для эквивалента 200% использованы 640 × 450 CSS-пикселей при коэффициенте 2 вместо 1280 × 900.

## Теоретические сведения

В адаптивной вёрстке размер содержимого зависит от доступной ширины. Медиазапрос изменяет структуру в заданных точках, а относительные единицы и функции плавно изменяют размеры между ними. В Mobile First базовый набор правил определяет узкий экран. В Desktop First базовое состояние рассчитано на широкий экран, затем уменьшается число колонок.

## Ход выполнения

[Начальная страница](index.html) открывает все задания. В каждом каталоге level1, level2 или level3 находится index.html и внешняя таблица css/style.css.

Ветка desktop-first объединена с основной разработкой. Альтернативные страницы desktop.html подключают css/desktop.css.

### 3.1. Базовый уровень. Занятия и аудитории

Расписание переходит от одной колонки к двум при 768 px. Отступ между днями ограничен снизу и сверху, поэтому сохраняется при узком окне.

[level1/css/style.css](level1/css/style.css)

~~~css
/* Высота рабочей области за вычетом шапки */
:root {
  --top: 4rem;
}
body {
  padding-top: var(--top);
}
header {
  position: fixed;
  inset: 0 0 auto;
  background: var(--card);
  height: var(--top);
  padding: 0 4%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 2;
}
header small {
  display: none;
}
header h1 {
  font-size: clamp(0.95rem, 2vw, 1.6rem);
  margin: 0;
}
header a {
  font-size: 0.85em;
}
main {
  min-height: calc(100vh - var(--top));
  width: min(94%, 80rem);
  padding-block: max(1rem, 2vw);
  align-content: start;
}
.responsive {
  display: grid;
  gap: clamp(0.75rem, 2vw, 2rem);
}
.menu {
  grid-column: 1/-1;
}
.scroll table {
  min-width: 560px;
}
.responsive {
  grid-template-columns: 1fr;
}
.menu {
  flex-direction: column;
  align-items: start;
  gap: 0.4em;
} /* Планшет */
@media (min-width: 768px) {
  .responsive {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .menu {
    flex-direction: row;
    gap: 2em;
  }
} /* Широкий экран */
@media (min-width: 1024px) {
  .responsive {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
~~~

[level1/css/desktop.css](level1/css/desktop.css)

~~~css
/* Высота рабочей области за вычетом шапки */
:root {
  --top: 4rem;
}
body {
  padding-top: var(--top);
}
header {
  position: fixed;
  inset: 0 0 auto;
  background: var(--card);
  height: var(--top);
  padding: 0 4%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 2;
}
header small {
  display: none;
}
header h1 {
  font-size: clamp(0.95rem, 2vw, 1.6rem);
  margin: 0;
}
header a {
  font-size: 0.85em;
}
main {
  min-height: calc(100vh - var(--top));
  width: min(94%, 80rem);
  padding-block: max(1rem, 2vw);
  align-content: start;
}
.responsive {
  display: grid;
  gap: clamp(0.75rem, 2vw, 2rem);
}
.menu {
  grid-column: 1/-1;
}
.scroll table {
  min-width: 560px;
}
.responsive {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.menu {
  gap: 2em;
} /* Планшет */
@media (max-width: 1023.98px) {
  .responsive {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
} /* Телефон */
@media (max-width: 767.98px) {
  .responsive {
    grid-template-columns: 1fr;
  }
  .menu {
    flex-direction: column;
    align-items: start;
    gap: 0.4em;
  }
}
~~~

### 3.2. Средний уровень. Мониторинг серверов

В панели серверов карточки отделены от журнала. Обе версии доступны по ссылкам Mobile First и Desktop First. В узком окне навигация становится вертикальной.

[level2/css/style.css](level2/css/style.css)

~~~css
/* Высота рабочей области за вычетом шапки */
:root {
  --top: 4rem;
}
body {
  padding-top: var(--top);
}
header {
  position: fixed;
  inset: 0 0 auto;
  background: var(--card);
  height: var(--top);
  padding: 0 4%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 2;
}
header small {
  display: none;
}
header h1 {
  font-size: clamp(0.95rem, 2vw, 1.6rem);
  margin: 0;
}
header a {
  font-size: 0.85em;
}
main {
  min-height: calc(100vh - var(--top));
  width: min(94%, 80rem);
  padding-block: max(1rem, 2vw);
  align-content: start;
}
.responsive {
  display: grid;
  gap: clamp(0.75rem, 2vw, 2rem);
}
.menu {
  grid-column: 1/-1;
}
.scroll table {
  min-width: 560px;
}
.responsive {
  grid-template-columns: 1fr;
}
.menu {
  flex-direction: column;
  align-items: start;
  gap: 0.4em;
} /* Планшет */
@media (min-width: 768px) {
  .responsive {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .menu {
    flex-direction: row;
    gap: 2em;
  }
} /* Широкий экран */
@media (min-width: 1024px) {
  .responsive {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
~~~

[level2/css/desktop.css](level2/css/desktop.css)

~~~css
/* Высота рабочей области за вычетом шапки */
:root {
  --top: 4rem;
}
body {
  padding-top: var(--top);
}
header {
  position: fixed;
  inset: 0 0 auto;
  background: var(--card);
  height: var(--top);
  padding: 0 4%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 2;
}
header small {
  display: none;
}
header h1 {
  font-size: clamp(0.95rem, 2vw, 1.6rem);
  margin: 0;
}
header a {
  font-size: 0.85em;
}
main {
  min-height: calc(100vh - var(--top));
  width: min(94%, 80rem);
  padding-block: max(1rem, 2vw);
  align-content: start;
}
.responsive {
  display: grid;
  gap: clamp(0.75rem, 2vw, 2rem);
}
.menu {
  grid-column: 1/-1;
}
.scroll table {
  min-width: 560px;
}
.responsive {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.menu {
  gap: 2em;
} /* Планшет */
@media (max-width: 1023.98px) {
  .responsive {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
} /* Телефон */
@media (max-width: 767.98px) {
  .responsive {
    grid-template-columns: 1fr;
  }
  .menu {
    flex-direction: column;
    align-items: start;
    gap: 0.4em;
  }
}
~~~

### 3.3. Продвинутый уровень. Энергосеть города

Трёхколоночная панель подстанций упрощается до двух и одной колонки. Широкая таблица прокручивается внутри контейнера. Выполнены проверки в портретной и альбомной ориентации. Для эквивалента 200% использованы 640 × 450 CSS-пикселей при коэффициенте 2 вместо 1280 × 900.

Файл [level3/css/style.css](level3/css/style.css) совпадает с level2/css/style.css.

Файл [level3/css/desktop.css](level3/css/desktop.css) совпадает с level2/css/desktop.css.

## Реализация и проверка

Проверка Nu HTML Checker не выявила ошибок разметки. Страницы проверены в Microsoft Edge.

Единица|Применение|Обоснование
---|---|---
em|Интервалы меню|Зависят от шрифта
rem|Высота шапки|Единая база
%|Ширина 94%|Боковые поля
vw|Размер заголовка|Связь с шириной окна
vh|Высота main|Заполнение экрана

Функция|Выражение|Задача
---|---|---
calc|calc(100vh - var(--top))|Компенсация шапки
clamp|clamp(.75rem, 2vw, 2rem)|Пределы отступов
min|min(94%, 80rem)|Ширина контейнера
max|max(1rem, 2vw)|Минимум вертикального поля

Ширина|Ожидание|Измерение в Edge
---|---|---
320 px|Одна колонка|300,8 px
768 px|Две колонки|По 353,3 px
1024 px|Две у расписания, три у панелей|471,0 либо 307,2 px
1920 px|Ограничение ширины|624 либо 405,3 px

## Скриншоты

**Занятия и аудитории · 1024 px**

![Занятия и аудитории · 1024 px](report/screenshots/task-1-level-1024.png)

**Занятия и аудитории · 1920 px**

![Занятия и аудитории · 1920 px](report/screenshots/task-1-level-1920.png)

**Занятия и аудитории · 320 px**

![Занятия и аудитории · 320 px](report/screenshots/task-1-level-320.png)

**Занятия и аудитории · 768 px**

![Занятия и аудитории · 768 px](report/screenshots/task-1-level-768.png)

**Занятия и аудитории · Desktop First при 640 px**

![Занятия и аудитории · Desktop First при 640 px](report/screenshots/task-1-level-desktop.png)

**Занятия и аудитории · Альбомная ориентация**

![Занятия и аудитории · Альбомная ориентация](report/screenshots/task-1-level-landscape.png)

**Мониторинг серверов · 1024 px**

![Мониторинг серверов · 1024 px](report/screenshots/task-2-level-1024.png)

**Мониторинг серверов · 1920 px**

![Мониторинг серверов · 1920 px](report/screenshots/task-2-level-1920.png)

**Мониторинг серверов · 320 px**

![Мониторинг серверов · 320 px](report/screenshots/task-2-level-320.png)

**Мониторинг серверов · 768 px**

![Мониторинг серверов · 768 px](report/screenshots/task-2-level-768.png)

**Мониторинг серверов · Desktop First при 640 px**

![Мониторинг серверов · Desktop First при 640 px](report/screenshots/task-2-level-desktop.png)

**Мониторинг серверов · Альбомная ориентация**

![Мониторинг серверов · Альбомная ориентация](report/screenshots/task-2-level-landscape.png)

**Энергосеть города · 1024 px**

![Энергосеть города · 1024 px](report/screenshots/task-3-level-1024.png)

**Энергосеть города · 1920 px**

![Энергосеть города · 1920 px](report/screenshots/task-3-level-1920.png)

**Энергосеть города · 320 px**

![Энергосеть города · 320 px](report/screenshots/task-3-level-320.png)

**Энергосеть города · 768 px**

![Энергосеть города · 768 px](report/screenshots/task-3-level-768.png)

**Энергосеть города · Desktop First при 640 px**

![Энергосеть города · Desktop First при 640 px](report/screenshots/task-3-level-desktop.png)

**Энергосеть города · Дерево элементов Edge DevTools**

![Энергосеть города · Дерево элементов Edge DevTools](report/screenshots/task-3-level-devtools.png)

**Энергосеть города · Альбомная ориентация**

![Энергосеть города · Альбомная ориентация](report/screenshots/task-3-level-landscape.png)

**Энергосеть города · Эквивалент масштаба 200%**

![Энергосеть города · Эквивалент масштаба 200%](report/screenshots/task-3-level-zoom.png)

## Вывод

Основным выбран Mobile First, так как на телефоне данные читаются последовательно. В Desktop First те же переходы заданы через max-width. В Edge горизонтального переполнения страницы не обнаружено. Nu HTML Checker не выявил ошибок HTML.

## Ответы на контрольные вопросы

**1. Что такое адаптивная вёрстка? Какие условия необходимы, чтобы интерфейс считался адаптивным?**

Адаптивная страница меняет компоновку по доступному месту. Для этого нужны корректный viewport, гибкие размеры и правила для точек перелома.

**2. Зачем нужен метатег viewport и что произойдёт, если его не указать?**

width=device-width устанавливает ширину окна в CSS-пикселях устройства. Без него мобильный браузер может масштабировать широкую виртуальную страницу.

**3. Чем отличаются единицы em и rem? От какого элемента вычисляется каждая из них?**

rem относится к размеру шрифта корня. em при задании font-size зависит от родителя, в отступах от размера шрифта элемента.

**4. Почему при вложенности элементов значения в em могут накапливаться? Приведите пример.**

При последовательном font-size: 1.2em коэффициенты перемножаются. На двух уровнях получается 1,44 размера исходного текста. rem устраняет накопление.

**5. В чём отличие единиц vw и vh от процентов? Какие проблемы возникают при использовании 100vw и 100vh на мобильных устройствах?**

vw и vh равны сотой части ширины и высоты окна. Проценты зависят от базы свойства. Мобильные панели могут менять видимую высоту, для неё подходит dvh.

**6. Опишите синтаксис медиазапроса. Какие логические операторы в нём используются?**

Условие @media (min-width: 768px) применяет блок от 768 px. and соединяет условия, запятая задаёт альтернативы, not отрицает.

**7. В чём разница между подходами Mobile First и Desktop First? Как различаются используемые медиахарактеристики и порядок правил?**

Mobile First расширяет одноколоночную базу через min-width. Desktop First упрощает широкий макет через max-width. В этой работе первым читается мобильный вариант.

**8. Почему в Desktop First границы медиазапросов записывают как 1023.98px, а не 1023px?**

При одинаковой специфичности выигрывает более позднее правило. Поэтому узкие max-width ставят после широких. Дробные границы исключают наложение на 768 и 1024.

**9. Перечислите функции calc(), min(), max(), clamp() и опишите назначение каждой.**

calc вычисляет выражение, min выбирает меньшее, max большее, clamp ограничивает предпочтительную величину снизу и сверху.

**10. Как с помощью clamp() задать заголовок, который растёт от 1,25 rem на мобильном до 2 rem на десктопе?**

В clamp(1rem, 3vw, 2rem) заголовок растёт вместе с окном в пределах от 1 до 2 rem.

**11. Почему clamp() не может полностью заменить медиазапросы?**

Функция управляет отдельной величиной. Для смены количества колонок или направления меню нужен отдельный набор правил.

**12. Как проверить срабатывание медиазапросов с помощью инструментов разработчика браузера?**

В режиме эмуляции задают ширины до и после порога. В Styles видны активные условия, в Computed итоговое значение.

**13. Какие признаки указывают на ошибку адаптивной вёрстки при проверке на разрешении 320 px?**

Признаки ошибки — прокрутка всей страницы по горизонтали, потеря текста, перекрытие шапкой и слишком мелкие элементы управления.

**14. Какие требования к оформлению CSS-кода (стилевые стандарты) необходимо соблюдать при написании медиазапросов?**

Запросы группируют по компонентам, комментируют назначение и упорядочивают точки перелома. Единый отступ и отдельные строки облегчают сравнение версий.

## Запуск

Откройте index.html в корне папки sr5_inf и выберите уровень. Все ресурсы подключены локально.
