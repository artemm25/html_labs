// Находим элементы страницы
const billInput = document.getElementById('bill');
const tipSelect = document.getElementById('tip');
const calcBtn = document.getElementById('calcBtn');
const resultBlock = document.getElementById('result');
 
// Функция расчёта чаевых
function calculateTips() {
    // Получаем значения из полей
    const bill = Number(billInput.value);
    const tipPercent = Number(tipSelect.value);
 
    // Проверяем правильность суммы
    if (billInput.value === '' || !Number.isFinite(bill) || bill <= 0) {
        resultBlock.textContent = 'Пожалуйста, введите корректную сумму.';
        resultBlock.style.borderColor = 'red';
        return;
    }
 
    // Вычисляем чаевые и итоговую сумму
    const tipAmount = bill * tipPercent / 100;
    const total = bill + tipAmount;
 
    // Показываем результат
    resultBlock.textContent =
        'Сумма счёта: ' + bill.toFixed(2) + ' ₽\n' +
        'Чаевые (' + tipPercent + '%): ' + tipAmount.toFixed(2) + ' ₽\n' +
        'Итого: ' + total.toFixed(2) + ' ₽';
 
    // Меняем цвет рамки в зависимости от процента
    if (tipPercent < 10) {
        resultBlock.style.borderColor = 'green';
    } else if (tipPercent <= 15) {
        resultBlock.style.borderColor = 'orange';
    } else {
        resultBlock.style.borderColor = 'red';
    }
}
 
// Запускаем расчёт после нажатия кнопки
calcBtn.addEventListener('click', calculateTips);
