function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

const validatePassword = (password) => password.length >= 6;

const VALID_CREDENTIALS = {
    email: 'test@example.com',
    password: 'password123'
};

const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberCheckbox = document.getElementById('remember');
const toggleBtn = document.getElementById('toggle-password');

if (localStorage.getItem('rememberedEmail')) {
    emailInput.value = localStorage.getItem('rememberedEmail');
    rememberCheckbox.checked = true;
}

form.addEventListener('submit', (event) => {
    event.preventDefault(); // Отменяем перезагрузку
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!validateEmail(email)) {
        alert('Пожалуйста, введите корректный email.');
        return;
    }
    if (!validatePassword(password)) {
        alert('Пароль должен содержать минимум 6 символов.');
        return;
    }

    if (email === VALID_CREDENTIALS.email && password === VALID_CREDENTIALS.password) {
        alert('Успешный вход!');
        if (rememberCheckbox.checked) {
            localStorage.setItem('rememberedEmail', email);
        } else {
            localStorage.removeItem('rememberedEmail');
        }
    } else {
        alert('Неверный email или пароль.');
    }
});

toggleBtn.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    toggleBtn.textContent = type === 'password' ? 'show' : 'hide';
});

function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.textContent = '❄';
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
    document.body.appendChild(snowflake);
    setTimeout(() => snowflake.remove(), 5000);
}
setInterval(createSnowflake, 300);
