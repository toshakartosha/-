const orderForm = document.getElementById('orderForm');
const orderResult = document.getElementById('orderResult');

orderForm.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!orderForm.checkValidity()) {
        orderForm.reportValidity();
        return;
    }

    const formData = new FormData(orderForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const message = formData.get('message');

    orderResult.textContent =
        `Спасибо, ${name}! Заявка принята. E-mail: ${email}; телефон: ${phone}. Описание: ${message}`;
    orderForm.reset();
});


const subscribeForm = document.getElementById('subscribeForm');
const subscribeResult = document.getElementById('subscribeResult');

function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const control = input.closest('.form-control');
    control.classList.remove('valid');
    control.classList.add('invalid');
    document.getElementById(inputId + 'Error').textContent = message;
}

function showValid(inputId) {
    const input = document.getElementById(inputId);
    const control = input.closest('.form-control');
    control.classList.remove('invalid');
    control.classList.add('valid');
    document.getElementById(inputId + 'Error').textContent = '';
}

subscribeForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('subName').value.trim();
    const email = document.getElementById('subEmail').value.trim();
    const ageValue = document.getElementById('subAge').value.trim();

    let isValid = true;

    if (name.length < 2 || name.length > 40 || !/^[А-Яа-яЁёA-Za-z -]+$/.test(name)) {
        showError('subName', 'Введите имя (2–40 букв; допустимы пробел и дефис).');
        isValid = false;
    } else {
        showValid('subName');
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[A-Za-zА-Яа-яЁё]{2,}$/;
    if (!emailPattern.test(email)) {
        showError('subEmail', 'Введите корректный адрес, например name@example.com.');
        isValid = false;
    } else {
        showValid('subEmail');
    }

    const age = Number(ageValue);
    if (ageValue === '' || !Number.isInteger(age) || age < 14 || age > 100) {
        showError('subAge', 'Укажите целый возраст от 14 до 100 лет.');
        isValid = false;
    } else {
        showValid('subAge');
    }

    if (!isValid) {
        subscribeResult.textContent = 'Пожалуйста, исправьте ошибки в отмеченных полях.';
        subscribeResult.style.color = '#c62828';
        return;
    }

    subscribeResult.style.color = '#245b3d';
    subscribeResult.textContent =
        `Подписка оформлена! Имя: ${name}; e-mail: ${email}; возраст: ${age}.`;
    subscribeForm.reset();

    subscribeForm.querySelectorAll('.form-control').forEach(function (control) {
        control.classList.remove('valid', 'invalid');
    });
});

const themeButton = document.getElementById('themeButton');
const hero = document.getElementById('hero');

themeButton.addEventListener('click', function () {
    hero.classList.toggle('hero--alternate');
});

document.querySelectorAll('.features__item').forEach(function (item) {
    item.addEventListener('click', function () {
        item.classList.toggle('is-highlighted');
    });
});
