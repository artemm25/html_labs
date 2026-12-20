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
