const cartButton = document.querySelector("#add-to-cart");
const cartStatus = document.querySelector("#cart-status");
const form = document.querySelector("#registration-form");
const formStatus = document.querySelector("#form-status");
const experience = document.querySelector("#experience");
const experienceValue = document.querySelector("#experience-value");
cartButton.addEventListener("click", () => {
cartStatus.textContent = "Беспроводные наушники SoundWave добавлены в корзину.";
});
experience.addEventListener("input", () => {
experienceValue.value = experience.value;
experienceValue.textContent = experience.value;
});
form.addEventListener("submit", (event) => {
event.preventDefault();
if (!form.checkValidity()) {
form.reportValidity();
formStatus.textContent = "Пожалуйста, проверьте правильность заполнения полей.";
return;
}
formStatus.textContent = "Форма заполнена корректно. Демонстрационная регистрация выполнена.";
form.reset();
experienceValue.value = "5";
experienceValue.textContent = "5";
});
