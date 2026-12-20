"use strict";
// На учебном сервере проверяем POST. На статическом сайте остаёмся в браузере.
document.querySelectorAll('form[action="demo"]').forEach(form => {
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const out = form.querySelector("output");
    if (location.origin !== "http://127.0.0.1:8000") {
      out.textContent = "Поля заполнены верно. Демонстрация без отправки.";
      return;
    }
    try {
      const result = await fetch(form.action, {method: "POST", body: new FormData(form)});
      if (!result.ok) throw Error();
      out.textContent = await result.text();
    } catch {
      out.textContent = "Не удалось выполнить POST. Проверьте сервер и размер файла.";
    }
  });
});
const repeatPass = document.querySelector("#confirm");
function compare() {
  const match = repeatPass.value === document.querySelector("#password").value;
  repeatPass.setCustomValidity(match ? "" : "Пароли не совпадают");
}
if (repeatPass) {
  repeatPass.addEventListener("input", compare);
  document.querySelector("#password").addEventListener("input", compare);
}

// Вспомогательные функции используются на всех страницах.
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const listen = (selector, type, fn) => one(selector)?.addEventListener(type, fn);
function add(parent, tag, text = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.appendChild(node);
  return node;
}
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem("mir6." + key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem("mir6." + key, JSON.stringify(value)); }
  catch {
    if (one("#storageNote")) one("#storageNote").textContent = "Хранилище недоступно.";
  }
}
// Общие элементы и раскрытие блоков
function theme(dark) {
  document.body.classList.toggle("dark", dark);
  document.body.classList.toggle("light", !dark);
  one("#theme").textContent = dark ? "Светлая тема" : "Тёмная тема";
}
theme(read("dark", matchMedia("(prefers-color-scheme: dark)").matches));
listen("#theme", "click", () => {
  const dark = !document.body.classList.contains("dark");
  theme(dark);
  save("dark", dark);
});
function clock() { one("time").textContent = new Date().toLocaleTimeString("ru-RU"); }
clock();
setInterval(clock, 1000);
listen("#greet", "click", () => one("#hello").showModal());
listen("#close", "click", () => one("#hello").close());
function toggle(id, title) {
  listen(id, "click", ({currentTarget: b}) => {
    const box = document.getElementById(b.getAttribute("aria-controls"));
    box.hidden = !box.hidden;
    b.setAttribute("aria-expanded", String(!box.hidden));
    b.textContent = (box.hidden ? "Показать " : "Скрыть ") + title;
  });
}
toggle("#bioButton", "подробности");
toggle("#scheduleButton", "расписание");
listen("#addFriend", "click", e => {
  const form = one("#friendForm");
  form.hidden = !form.hidden;
  e.currentTarget.setAttribute("aria-expanded", String(!form.hidden));
  if (!form.hidden) one("#friendName").focus();
});
listen("#friendForm", "submit", e => {
  e.preventDefault();
  const name = one("#friendName").value.trim();
  if (!name) return;
  const card = add(one("#friends"), "article");
  add(card, "h3", name);
  add(card, "p", "Новый друг");
  e.target.reset();
  one("#addFriend").click();
});
// Ошибки выводятся под полями. Проверка выполняется до общей отправки.
const feedback = one("#feedback");
if (feedback) {
  feedback.noValidate = true;
  const inputs = all("#feedback :is(input,textarea,select)");
  const messages = ["Укажите имя.", "Проверьте адрес почты.", "Выберите тему.",
    "Введите не менее 10 символов.", "Подтвердите согласие."];
  function validate(el, i) {
    const valid = el.validity.valid && el.value.trim().length >= Math.max(0, el.minLength || 0);
    el.setAttribute("aria-invalid", String(!valid));
    one("#error" + i).textContent = valid ? "" : messages[i];
    return valid;
  }
  inputs.forEach((el, i) => {
    const error = add(el.closest("label"), "span");
    error.className = "error";
    error.id = "error" + i;
    el.setAttribute("aria-describedby", error.id);
    el.addEventListener("input", () => validate(el, i));
  });
  feedback.addEventListener("submit", e => {
    one("#feedback output").textContent = "";
    const bad = inputs.filter((el, i) => !validate(el, i));
    if (bad.length) {
      e.preventDefault();
      e.stopImmediatePropagation();
      bad[0].focus();
    }
  }, true);
}
// Галерея, миниатюры и циклическая навигация
const thumbs = all(".thumbs button");
let slide = 0;
function show(i) {
  slide = (i + thumbs.length) % thumbs.length;
  const image = thumbs[slide].querySelector("img");
  one("#gallery figure img").src = image.src;
  one("#gallery figure img").alt = image.alt;
  one("figcaption").textContent = (slide + 1) + " из " + thumbs.length + ". " + image.alt;
  thumbs.forEach((b, n) => b.setAttribute("aria-pressed", String(n === slide)));
}
if (thumbs.length) show(0);
thumbs.forEach((b, i) => {
  b.addEventListener("click", () => show(i));
  b.addEventListener("mouseover", () => { b.title = b.querySelector("img").alt; });
});
listen("#next", "click", () => show(slide + 1));
listen("#prev", "click", () => show(slide - 1));
// Дела сохраняются после каждого изменения
const stored = read("tasks", []);
const tasks = Array.isArray(stored) ? stored.filter(t => typeof t?.text === "string") : [];
function renderTasks() {
  const list = one("#tasks");
  list.replaceChildren();
  tasks.forEach((task, i) => {
    const row = add(list, "li");
    row.className = "tools";
    const label = add(row, "label");
    const box = add(label, "input");
    box.type = "checkbox";
    box.checked = task.done;
    add(label, "span", task.text);
    box.addEventListener("change", () => {
      task.done = box.checked;
      save("tasks", tasks);
    });
    const del = add(row, "button", "Удалить");
    del.type = "button";
    del.addEventListener("click", () => {
      tasks.splice(i, 1);
      save("tasks", tasks);
      renderTasks();
    });
  });
}
if (one("#tasks")) renderTasks();
listen("#taskForm", "submit", e => {
  e.preventDefault();
  const text = one("#task").value.trim();
  if (!text) return;
  tasks.push({text, done: false});
  save("tasks", tasks);
  e.target.reset();
  renderTasks();
});
// Процентные координаты сохраняют положение метки при изменении ширины
listen("#map", "click", e => {
  const b = e.currentTarget.getBoundingClientRect();
  const x = e.detail ? (e.clientX - b.left) / b.width * 100 : 50;
  const y = e.detail ? (e.clientY - b.top) / b.height * 100 : 50;
  const pin = one("#pin");
  pin.hidden = false;
  pin.style.left = x + "%";
  pin.style.top = y + "%";
  one("#coords").textContent = "X = " + x.toFixed(1) + " %, Y = " + y.toFixed(1) + " %";
});
listen("#search", "input", e => {
  const q = e.target.value.trim().toLowerCase();
  const rows = all("#roster tbody tr");
  rows.forEach(r => { r.hidden = !r.cells[0].textContent.toLowerCase().includes(q); });
  one("#count").textContent = "Найдено записей: " + rows.filter(r => !r.hidden).length;
});
// Интерактивная архитектура и фильтр групп строк
const levels = [
  ["Трекер", "Сервис маршрутов", "Диспетчер", "Сервис уведомляет диспетчера о тревоге."],
  ["Шлюз MQTT", "Сервер обработки", "Веб-панель", "Сервер отдаёт статус панели через API."],
  ["Приём пакета", "Проверка порога", "Запись события", "Правила передают событие в архив."]
];
function level(i) {
  if (!Number.isInteger(i) || !levels[i]) i = 0;
  all("#flow strong").forEach((el, n) => { el.textContent = levels[i][n]; });
  one("#relation").textContent = levels[i][3];
  all("#modes button").forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
  save("level", i);
}
if (one("#modes")) {
  level(read("level", 0));
  all("#modes button").forEach((b, i) => b.addEventListener("click", () => level(i)));
}
listen("#filter", "change", e => {
  const type = e.target.value;
  all("#components tbody").forEach(group => {
    group.hidden = !!type && group.querySelector("th").textContent !== type;
  });
  const links = ["Трекер передаёт точку шлюзу.", "Шлюз передаёт пакет правилам.",
    "Архив принимает события от правил.", "Панель запрашивает статус через API."];
  one("#links").textContent = links[e.target.selectedIndex - 1] || "Показаны все связи.";
});
// Содержимое доступно и в браузерах без IntersectionObserver
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add("reveal");
      observer.unobserve(entry.target);
    }
  }, {threshold: .05});
  all("main section").forEach(el => observer.observe(el));
}
