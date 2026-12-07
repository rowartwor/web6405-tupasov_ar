class UserData {
    constructor(login, password, agree) {
        this.login = login;
        this.password = password;
        this.agree = agree;
    }

    print() {
        console.log('Данные пользователя');
        console.log('Логин:  ', this.login);
        console.log('Пароль: ', this.password);
        console.log('Согласие:', this.agree);
    }
}

const loginInput = document.querySelector('input[name="login"]');
const passwordInput = document.querySelector('input[name="password"]');
const agreeInput = document.querySelector('input[name="agree"]');

function setHint(name, text, ok) {
    const hint = document.querySelector(`[data-hint="${name}"]`);
    hint.textContent = text;
    hint.classList.toggle('login__hint_ok', ok === true);
    hint.classList.toggle('login__hint_error', ok === false);
}

loginInput.addEventListener('input', () => {
    const v = loginInput.value.trim();
    if (v.length === 0) {
        setHint('login', 'Введите логин', false);
    } else if (v.length < 3) {
        setHint('login', 'Логин должен содержать минимум 3 символа', false);
    } else {
        setHint('login', 'Логин корректен', true);
    }
});

passwordInput.addEventListener('input', () => {
    const v = passwordInput.value;
    if (v.length === 0) {
        setHint('password', 'Введите пароль', false);
    } else if (v.length < 8) {
        setHint('password', 'Пароль должен содержать минимум 8 символов', false);
    } else {
        setHint('password', 'Пароль корректен', true);
    }
});

agreeInput.addEventListener('change', () => {
    if (!agreeInput.checked) {
        setHint('agree', 'Необходимо согласие на обработку данных', false);
    } else {
        setHint('agree', '');
    }
});

setHint('login', 'Введите логин', false);
setHint('password', 'Введите пароль', false);
setHint('agree', 'Необходимо согласие на обработку данных', false);

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const form = event.target;
    const hasErrors = document.querySelector('.login__hint_error');
    if (hasErrors) {
        alert('Форма заполнена некорректно');
        return;
    }
    const user = new UserData(form.login.value, form.password.value, form.agree.checked);
    user.print();
    fetch('http://localhost:8000/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Ответ сервера: ', data);
        alert('Ответ сервера: ' + data.message);
        form.reset();
        document.querySelectorAll('.login__hint').forEach(el => {
            el.textContent = '';
            el.classList.remove('login__hint_ok', 'login__hint_error');
        });
    })
    .catch(error => {
        console.error('Ошибка:', error);
        alert('Не удалось отправить данные');
    });
});