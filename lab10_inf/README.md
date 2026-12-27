# Лабораторная работа № 10. Асинхронный JavaScript. Промисы и async/await

СКФУ · Институт перспективной инженерии  
Департамент цифровых, робототехнических систем и электроники  
Дисциплина «Информационные технологии и программирование»  
Мирзаханян Артем Геннадьевич · ПИЖ-б-о-26-2  
Проверила к.п.н., доцент Альбекова З. М.  
Ставрополь, 2026 · Вариант 6 · три уровня

https://github.com/artemm25/html_labs/tree/main/lab10_inf

## Цель работы

Освоить механизмы асинхронного программирования в JavaScript: создание промисов (new Promise), построение цепочек (then, catch, finally), обработку ошибок, использование синтаксиса async/await с try/catch, а также методы работы с группами промисов (Promise.all, Promise.race, Promise.allSettled). Научиться применять эти механизмы для загрузки телеметрии, опроса датчиков и обработки сетевых запросов в панелях мониторинга и интерфейсах операторов РЭС. Закрепить навыки оформления JavaScript-кода по стилевым стандартам и работы с Git в удалённых репозиториях (GitVerse, GitFlic или аналогах).

## Задания варианта 6

1. [События за последний час](level1/index.html) — Запрос журнала имитируется таймером. События 5 и 32 минуты назад проходят фильтр, запись 80 минут назад исключена. Основная кнопка работает через await, вторая демонстрирует цепочку then.
2. [Журналы серверов](level2/index.html) — Журналы трёх серверов запрашиваются асинхронно. Таймаут ограничен 700 мс. Первая неудача в режиме временного сбоя приводит к повтору. Таблица сохраняет результаты доступных серверов.
3. [Диспетчер энергосети](level3/index.html) — Пять подстанций обслуживают два параллельных обработчика. Максимум три попытки разделены паузами 150 и 300 мс. Кэш действует 15 секунд, при ошибке старое значение помечено как архивное. Сравнение запускает один набор промисов для all и allSettled.

## Теоретические сведения

Промис хранит состояние отложенной операции. Конструкция await приостанавливает текущую асинхронную функцию, сохраняя возможность обрабатывать действия пользователя. С помощью all операции ожидают совместно, с помощью allSettled получают исход каждой. Гонка с таймером ограничивает ожидание. Для остановки самой операции применяется сигнал отмены.

## Ход выполнения

[Начальная страница](index.html) открывает все задания. В каждом каталоге level1, level2 или level3 находится index.html и внешняя таблица css/style.css.

### 3.1. Базовый уровень. События за последний час

Запрос журнала имитируется таймером. События 5 и 32 минуты назад проходят фильтр, запись 80 минут назад исключена. Основная кнопка работает через await, вторая демонстрирует цепочку then.

[level1/js/script.js](level1/js/script.js)

~~~js
'use strict';
(() => {
  const ids = ['Журнал'],
    cache = new Map(),
    TTL = 15000;
  const select = (s) => document.querySelector(s),
    log = (text) => {
      select('.result').textContent += text + '\n';
      console.log(text);
    };
  let controller,
    mode,
    active = 0,
    peak = 0;
  function wait(ms, signal) {
    return new Promise((resolve, reject) => {
      signal.throwIfAborted();
      const stop = () => {
        clearTimeout(timer);
        reject(signal.reason);
      };
      const timer = setTimeout(() => {
        signal.removeEventListener('abort', stop);
        resolve();
      }, ms);
      signal.addEventListener('abort', stop, { once: true });
    });
  }
  // Каждый запрос можно прервать вручную или по истечении времени.
  async function request(id, attempt = 1) {
    const i = ids.indexOf(id),
      local = new AbortController(),
      signal = AbortSignal.any([controller.signal, local.signal]);
    if (mode === 'offline' || !navigator.onLine) throw Error(id + ' · сеть недоступна');
    const target = i === Math.min(1, ids.length - 1);
    active++;
    peak = Math.max(active, peak);
    try {
      const load = wait(mode === 'slow' && target ? 1300 : 240 + i * 50, signal).then(
        () => {
          if (target && (mode === 'error' || (mode === 'retry' && attempt === 1)))
            throw Error(id + ' · ошибка связи');
          if (id.startsWith('ПС')) return 'Нагрузка ' + [56, 94, 61, 82, 72][i] + '%';
          const now = Date.now();
          return [
            [5, 'Подключение'],
            [32, 'Проверка'],
            [80, 'Архив'],
          ]
            .filter(([m]) => m < 60)
            .map(
              ([m, event]) =>
                new Date(now - m * 60000).toLocaleTimeString('ru') + ' ' + event,
            )
            .join(' · ');
        },
      );
      const timeout = wait(700, signal).then(() => {
        throw Error(id + ' · таймаут 700 мс');
      });
      return await Promise.race([load, timeout]);
    } finally {
      active--;
      local.abort();
    }
  }
  async function retry(id) {
    const item = cache.get(id);
    if (mode === 'ok' && item?.expires > Date.now() && navigator.onLine) {
      log(id + ' · из кэша');
      return item.value;
    }
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const value = await request(id, attempt);
        cache.set(id, { value, expires: Date.now() + TTL });
        return value;
      } catch (error) {
        controller.signal.throwIfAborted();
        log(error.message + ' · попытка ' + attempt);
        if (attempt === 3 || !navigator.onLine || mode === 'offline') throw error;
        await wait(150 * 2 ** (attempt - 1), controller.signal);
      }
    }
  }
  // Очередь из двух обработчиков сохраняет порядок результатов.
  async function queue() {
    let next = 0;
    const results = [];
    async function worker() {
      while (next < ids.length) {
        controller.signal.throwIfAborted();
        const i = next++;
        const [outcome] = await Promise.allSettled([retry(ids[i])]);
        results[i] = outcome;
      }
    }
    await Promise.all([worker(), worker()]);
    return results;
  }
  function row(id, text) {
    const tr = select('tbody').insertRow();
    tr.insertCell().textContent = id;
    tr.insertCell().textContent = text;
  }
  function busy(value) {
    for (const button of document.querySelectorAll('button,select'))
      button.disabled = value;
    select('#cancel').disabled = !value;
  }
  function begin() {
    controller = new AbortController();
    mode = select('#mode').value;
    peak = 0;
    select('tbody').replaceChildren();
    select('.result').textContent = '';
    busy(true);
    select('output').textContent = 'Загрузка…';
    return performance.now();
  }
  function fail(error) {
    select('output').textContent = controller.signal.aborted ? 'Отменено' : error.message;
    log(select('output').textContent);
  }
  async function run(compare) {
    const start = begin();
    try {
      if (compare) {
        const serial = performance.now();
        for (const id of ids) {
          await Promise.allSettled([request(id)]);
          controller.signal.throwIfAborted();
        }
        log('Последовательно — ' + Math.round(performance.now() - serial) + ' мс');
        const parallel = performance.now(),
          jobs = ids.map((id) => request(id));
        const fast = Promise.all(jobs)
          .then(() => log('Promise.all · все успешны'))
          .catch((e) => log('Promise.all · ' + e.message));
        const results = await Promise.allSettled(jobs);
        await fast;
        controller.signal.throwIfAborted();
        log('Параллельно — ' + Math.round(performance.now() - parallel) + ' мс');
        log(
          'Promise.allSettled · успешно ' +
            results.filter((x) => x.status === 'fulfilled').length +
            ' из ' +
            ids.length,
        );
        results.forEach((r, i) => row(ids[i], r.value ?? r.reason.message));
      } else {
        const results = await queue();
        controller.signal.throwIfAborted();
        results.forEach((r, i) =>
          row(
            ids[i],
            r.value ??
              (cache.has(ids[i])
                ? 'Архив · ' + cache.get(ids[i]).value
                : r.reason.message),
          ),
        );
        log(
          'Получено ' +
            results.filter((x) => x.status === 'fulfilled').length +
            ' из ' +
            ids.length +
            ' · пик параллелизма ' +
            peak,
        );
      }
      select('output').textContent =
        'Завершено за ' + Math.round(performance.now() - start) + ' мс';
    } catch (e) {
      fail(e);
    } finally {
      busy(false);
    }
  }
  select('#start').onclick = () => run(false);
  select('#cancel').onclick = () => controller.abort();
  select('#compare')?.addEventListener('click', () => run(true));
  select('#chain').onclick = () => {
    begin();
    request(ids[Math.min(1, ids.length - 1)])
      .then((value) => {
        row(ids[Math.min(1, ids.length - 1)], value);
        select('output').textContent = 'Готово';
      })
      .catch(fail)
      .finally(() => busy(false));
  };
})();
~~~

### 3.2. Средний уровень. Журналы серверов

Журналы трёх серверов запрашиваются асинхронно. Таймаут ограничен 700 мс. Первая неудача в режиме временного сбоя приводит к повтору. Таблица сохраняет результаты доступных серверов.

Файл [level2/css/style.css](level2/css/style.css) совпадает с level1/css/style.css.

[level2/js/script.js](level2/js/script.js)

~~~js
'use strict';
(() => {
  const ids = ['Сервер A', 'Сервер B', 'Сервер C'],
    cache = new Map(),
    TTL = 15000;
  const select = (s) => document.querySelector(s),
    log = (text) => {
      select('.result').textContent += text + '\n';
      console.log(text);
    };
  let controller,
    mode,
    active = 0,
    peak = 0;
  function wait(ms, signal) {
    return new Promise((resolve, reject) => {
      signal.throwIfAborted();
      const stop = () => {
        clearTimeout(timer);
        reject(signal.reason);
      };
      const timer = setTimeout(() => {
        signal.removeEventListener('abort', stop);
        resolve();
      }, ms);
      signal.addEventListener('abort', stop, { once: true });
    });
  }
  // Каждый запрос можно прервать вручную или по истечении времени.
  async function request(id, attempt = 1) {
    const i = ids.indexOf(id),
      local = new AbortController(),
      signal = AbortSignal.any([controller.signal, local.signal]);
    if (mode === 'offline' || !navigator.onLine) throw Error(id + ' · сеть недоступна');
    const target = i === Math.min(1, ids.length - 1);
    active++;
    peak = Math.max(active, peak);
    try {
      const load = wait(mode === 'slow' && target ? 1300 : 240 + i * 50, signal).then(
        () => {
          if (target && (mode === 'error' || (mode === 'retry' && attempt === 1)))
            throw Error(id + ' · ошибка связи');
          if (id.startsWith('ПС')) return 'Нагрузка ' + [56, 94, 61, 82, 72][i] + '%';
          const now = Date.now();
          return [
            [5, 'Подключение'],
            [32, 'Проверка'],
            [80, 'Архив'],
          ]
            .filter(([m]) => m < 60)
            .map(
              ([m, event]) =>
                new Date(now - m * 60000).toLocaleTimeString('ru') + ' ' + event,
            )
            .join(' · ');
        },
      );
      const timeout = wait(700, signal).then(() => {
        throw Error(id + ' · таймаут 700 мс');
      });
      return await Promise.race([load, timeout]);
    } finally {
      active--;
      local.abort();
    }
  }
  async function retry(id) {
    const item = cache.get(id);
    if (mode === 'ok' && item?.expires > Date.now() && navigator.onLine) {
      log(id + ' · из кэша');
      return item.value;
    }
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const value = await request(id, attempt);
        cache.set(id, { value, expires: Date.now() + TTL });
        return value;
      } catch (error) {
        controller.signal.throwIfAborted();
        log(error.message + ' · попытка ' + attempt);
        if (attempt === 3 || !navigator.onLine || mode === 'offline') throw error;
        await wait(150 * 2 ** (attempt - 1), controller.signal);
      }
    }
  }
  // Очередь из двух обработчиков сохраняет порядок результатов.
  async function queue() {
    let next = 0;
    const results = [];
    async function worker() {
      while (next < ids.length) {
        controller.signal.throwIfAborted();
        const i = next++;
        const [outcome] = await Promise.allSettled([retry(ids[i])]);
        results[i] = outcome;
      }
    }
    await Promise.all([worker(), worker()]);
    return results;
  }
  function row(id, text) {
    const tr = select('tbody').insertRow();
    tr.insertCell().textContent = id;
    tr.insertCell().textContent = text;
  }
  function busy(value) {
    for (const button of document.querySelectorAll('button,select'))
      button.disabled = value;
    select('#cancel').disabled = !value;
  }
  function begin() {
    controller = new AbortController();
    mode = select('#mode').value;
    peak = 0;
    select('tbody').replaceChildren();
    select('.result').textContent = '';
    busy(true);
    select('output').textContent = 'Загрузка…';
    return performance.now();
  }
  function fail(error) {
    select('output').textContent = controller.signal.aborted ? 'Отменено' : error.message;
    log(select('output').textContent);
  }
  async function run(compare) {
    const start = begin();
    try {
      if (compare) {
        const serial = performance.now();
        for (const id of ids) {
          await Promise.allSettled([request(id)]);
          controller.signal.throwIfAborted();
        }
        log('Последовательно — ' + Math.round(performance.now() - serial) + ' мс');
        const parallel = performance.now(),
          jobs = ids.map((id) => request(id));
        const fast = Promise.all(jobs)
          .then(() => log('Promise.all · все успешны'))
          .catch((e) => log('Promise.all · ' + e.message));
        const results = await Promise.allSettled(jobs);
        await fast;
        controller.signal.throwIfAborted();
        log('Параллельно — ' + Math.round(performance.now() - parallel) + ' мс');
        log(
          'Promise.allSettled · успешно ' +
            results.filter((x) => x.status === 'fulfilled').length +
            ' из ' +
            ids.length,
        );
        results.forEach((r, i) => row(ids[i], r.value ?? r.reason.message));
      } else {
        const results = await queue();
        controller.signal.throwIfAborted();
        results.forEach((r, i) =>
          row(
            ids[i],
            r.value ??
              (cache.has(ids[i])
                ? 'Архив · ' + cache.get(ids[i]).value
                : r.reason.message),
          ),
        );
        log(
          'Получено ' +
            results.filter((x) => x.status === 'fulfilled').length +
            ' из ' +
            ids.length +
            ' · пик параллелизма ' +
            peak,
        );
      }
      select('output').textContent =
        'Завершено за ' + Math.round(performance.now() - start) + ' мс';
    } catch (e) {
      fail(e);
    } finally {
      busy(false);
    }
  }
  select('#start').onclick = () => run(false);
  select('#cancel').onclick = () => controller.abort();
  select('#compare')?.addEventListener('click', () => run(true));
  select('#chain').onclick = () => {
    begin();
    request(ids[Math.min(1, ids.length - 1)])
      .then((value) => {
        row(ids[Math.min(1, ids.length - 1)], value);
        select('output').textContent = 'Готово';
      })
      .catch(fail)
      .finally(() => busy(false));
  };
})();
~~~

### 3.3. Продвинутый уровень. Диспетчер энергосети

Пять подстанций обслуживают два параллельных обработчика. Максимум три попытки разделены паузами 150 и 300 мс. Кэш действует 15 секунд, при ошибке старое значение помечено как архивное. Сравнение запускает один набор промисов для all и allSettled.

Файл [level3/css/style.css](level3/css/style.css) совпадает с level1/css/style.css.

[level3/js/script.js](level3/js/script.js)

~~~js
'use strict';
(() => {
  const ids = ['ПС-01', 'ПС-02', 'ПС-03', 'ПС-04', 'ПС-05'],
    cache = new Map(),
    TTL = 15000;
  const select = (s) => document.querySelector(s),
    log = (text) => {
      select('.result').textContent += text + '\n';
      console.log(text);
    };
  let controller,
    mode,
    active = 0,
    peak = 0;
  function wait(ms, signal) {
    return new Promise((resolve, reject) => {
      signal.throwIfAborted();
      const stop = () => {
        clearTimeout(timer);
        reject(signal.reason);
      };
      const timer = setTimeout(() => {
        signal.removeEventListener('abort', stop);
        resolve();
      }, ms);
      signal.addEventListener('abort', stop, { once: true });
    });
  }
  // Каждый запрос можно прервать вручную или по истечении времени.
  async function request(id, attempt = 1) {
    const i = ids.indexOf(id),
      local = new AbortController(),
      signal = AbortSignal.any([controller.signal, local.signal]);
    if (mode === 'offline' || !navigator.onLine) throw Error(id + ' · сеть недоступна');
    const target = i === Math.min(1, ids.length - 1);
    active++;
    peak = Math.max(active, peak);
    try {
      const load = wait(mode === 'slow' && target ? 1300 : 240 + i * 50, signal).then(
        () => {
          if (target && (mode === 'error' || (mode === 'retry' && attempt === 1)))
            throw Error(id + ' · ошибка связи');
          if (id.startsWith('ПС')) return 'Нагрузка ' + [56, 94, 61, 82, 72][i] + '%';
          const now = Date.now();
          return [
            [5, 'Подключение'],
            [32, 'Проверка'],
            [80, 'Архив'],
          ]
            .filter(([m]) => m < 60)
            .map(
              ([m, event]) =>
                new Date(now - m * 60000).toLocaleTimeString('ru') + ' ' + event,
            )
            .join(' · ');
        },
      );
      const timeout = wait(700, signal).then(() => {
        throw Error(id + ' · таймаут 700 мс');
      });
      return await Promise.race([load, timeout]);
    } finally {
      active--;
      local.abort();
    }
  }
  async function retry(id) {
    const item = cache.get(id);
    if (mode === 'ok' && item?.expires > Date.now() && navigator.onLine) {
      log(id + ' · из кэша');
      return item.value;
    }
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const value = await request(id, attempt);
        cache.set(id, { value, expires: Date.now() + TTL });
        return value;
      } catch (error) {
        controller.signal.throwIfAborted();
        log(error.message + ' · попытка ' + attempt);
        if (attempt === 3 || !navigator.onLine || mode === 'offline') throw error;
        await wait(150 * 2 ** (attempt - 1), controller.signal);
      }
    }
  }
  // Очередь из двух обработчиков сохраняет порядок результатов.
  async function queue() {
    let next = 0;
    const results = [];
    async function worker() {
      while (next < ids.length) {
        controller.signal.throwIfAborted();
        const i = next++;
        const [outcome] = await Promise.allSettled([retry(ids[i])]);
        results[i] = outcome;
      }
    }
    await Promise.all([worker(), worker()]);
    return results;
  }
  function row(id, text) {
    const tr = select('tbody').insertRow();
    tr.insertCell().textContent = id;
    tr.insertCell().textContent = text;
  }
  function busy(value) {
    for (const button of document.querySelectorAll('button,select'))
      button.disabled = value;
    select('#cancel').disabled = !value;
  }
  function begin() {
    controller = new AbortController();
    mode = select('#mode').value;
    peak = 0;
    select('tbody').replaceChildren();
    select('.result').textContent = '';
    busy(true);
    select('output').textContent = 'Загрузка…';
    return performance.now();
  }
  function fail(error) {
    select('output').textContent = controller.signal.aborted ? 'Отменено' : error.message;
    log(select('output').textContent);
  }
  async function run(compare) {
    const start = begin();
    try {
      if (compare) {
        const serial = performance.now();
        for (const id of ids) {
          await Promise.allSettled([request(id)]);
          controller.signal.throwIfAborted();
        }
        log('Последовательно — ' + Math.round(performance.now() - serial) + ' мс');
        const parallel = performance.now(),
          jobs = ids.map((id) => request(id));
        const fast = Promise.all(jobs)
          .then(() => log('Promise.all · все успешны'))
          .catch((e) => log('Promise.all · ' + e.message));
        const results = await Promise.allSettled(jobs);
        await fast;
        controller.signal.throwIfAborted();
        log('Параллельно — ' + Math.round(performance.now() - parallel) + ' мс');
        log(
          'Promise.allSettled · успешно ' +
            results.filter((x) => x.status === 'fulfilled').length +
            ' из ' +
            ids.length,
        );
        results.forEach((r, i) => row(ids[i], r.value ?? r.reason.message));
      } else {
        const results = await queue();
        controller.signal.throwIfAborted();
        results.forEach((r, i) =>
          row(
            ids[i],
            r.value ??
              (cache.has(ids[i])
                ? 'Архив · ' + cache.get(ids[i]).value
                : r.reason.message),
          ),
        );
        log(
          'Получено ' +
            results.filter((x) => x.status === 'fulfilled').length +
            ' из ' +
            ids.length +
            ' · пик параллелизма ' +
            peak,
        );
      }
      select('output').textContent =
        'Завершено за ' + Math.round(performance.now() - start) + ' мс';
    } catch (e) {
      fail(e);
    } finally {
      busy(false);
    }
  }
  select('#start').onclick = () => run(false);
  select('#cancel').onclick = () => controller.abort();
  select('#compare')?.addEventListener('click', () => run(true));
  select('#chain').onclick = () => {
    begin();
    request(ids[Math.min(1, ids.length - 1)])
      .then((value) => {
        row(ids[Math.min(1, ids.length - 1)], value);
        select('output').textContent = 'Готово';
      })
      .catch(fail)
      .finally(() => busy(false));
  };
})();
~~~

## Реализация и проверка

Проверка Nu HTML Checker не выявила ошибок разметки. Страницы проверены в Microsoft Edge.

Метод|Использование
---|---
new Promise|Таймер и обработка отмены
then, catch, finally|Вывод, обработка ошибки, разблокировка
async/await и try/catch|Ожидание запроса и повтор
Promise.all|Совместное ожидание обработчиков
Promise.race|Ответ либо таймаут
Promise.allSettled|Сохранение частичных результатов
AbortController|Остановка очереди и ожиданий
Map|Значение и срок действия

## Скриншоты

**События за последний час**

![События за последний час](report/screenshots/task-1-level.png)

**Журналы серверов**

![Журналы серверов](report/screenshots/task-2-level.png)

**Диспетчер энергосети · Отмена**

![Диспетчер энергосети · Отмена](report/screenshots/task-3-level-cancel.png)

**Диспетчер энергосети · Последовательная и параллельная загрузка**

![Диспетчер энергосети · Последовательная и параллельная загрузка](report/screenshots/task-3-level-compare.png)

**Диспетчер энергосети · Частичный отказ**

![Диспетчер энергосети · Частичный отказ](report/screenshots/task-3-level-error.png)

**Диспетчер энергосети · Отключённая сеть**

![Диспетчер энергосети · Отключённая сеть](report/screenshots/task-3-level-offline.png)

**Диспетчер энергосети · Повторный запрос**

![Диспетчер энергосети · Повторный запрос](report/screenshots/task-3-level-retry.png)

**Диспетчер энергосети · Таймаут**

![Диспетчер энергосети · Таймаут](report/screenshots/task-3-level-slow.png)

**Диспетчер энергосети**

![Диспетчер энергосети](report/screenshots/task-3-level.png)

## Вывод

При отказе одного узла all сообщает об ошибке, а allSettled сохраняет результаты остальных. При отключении сети браузера доступные архивные данные отображаются с явной пометкой. Отмена прекращает ожидание и разблокирует кнопки. Время измеряется при каждом запуске.

## Ответы на контрольные вопросы

**1. Что такое промис? Перечислите три состояния и опишите переходы между ними.**

Промис представляет будущий результат. Из pending он однократно переходит в fulfilled со значением или rejected с причиной.

**2. Чем then отличается от catch? Можно ли использовать then с двумя аргументами вместо catch?**

then принимает обработчики успеха и отказа. catch(f) эквивалентен then(undefined, f) и после then также ловит исключения его успешного обработчика.

**3. Для чего используется finally? Получает ли он аргументы и изменяет ли результат цепочки?**

finally вызывается без аргументов при любом исходе. Он подходит для разблокировки кнопки. Если обработчик не бросает ошибку, исход сохраняется.

**4. Как обработать ошибку, возникшую в середине цепочки then? Что произойдёт, если catch отсутствует?**

Исключение в then отклоняет следующий промис. Ближайший catch получает ошибку и может восстановить цепочку, вернув значение.

**5. Что возвращает async-функция? Можно ли использовать await вне async-функции?**

async-функция всегда возвращает промис. await разрешён в async-функциях и на верхнем уровне модулей.

**6. Чем async/await отличается от цепочек then? Когда предпочтителен каждый подход?**

await позволяет расположить зависимые операции последовательно и перехватывать ошибки через try/catch. Короткие независимые преобразования удобно записывать через then.

**7. Чем отличается Promise.all от Promise.allSettled? Приведите сценарий для каждого.**

Promise.all отклоняется при первом отказе. allSettled ждёт все результаты и возвращает статусы. Уже запущенные операции сами не отменяются.

**8. Для чего используется Promise.race? Как с его помощью реализовать таймаут?**

race принимает исход первого завершившегося промиса. В работе запрос конкурирует с таймером на 700 мс, затем лишнее ожидание отменяется.

**9. В чём разница между последовательным await в цикле и параллельным через Promise.all? Как это влияет на время выполнения?**

await внутри цикла откладывает запуск следующего запроса. При одновременном запуске независимых операций длительность близка к самому медленному запросу.

**10. Как избежать UnhandledPromiseRejection? Какие инструменты отладки помогают выявить необработанные ошибки?**

У каждой цепочки должен быть обработчик отказа. Для диагностики используют Console, остановку на исключениях и событие unhandledrejection.

## Запуск

Откройте index.html в корне папки lab10_inf и выберите уровень. Все ресурсы подключены локально. Выберите сценарий и нажмите «Загрузить». Для проверки кэша повторите успешный запрос в течение 15 секунд. Для проверки отмены выберите таймаут и нажмите «Отмена» во время загрузки.
