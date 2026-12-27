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
