interface Credentials {
    email: string;
    password: string;
}

function validateEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

const validatePassword = (password: string): boolean => password.length >= 6;

const VALID_CREDENTIALS: Credentials = {
    email: 'test@example.com',
    password: 'password123'
};

const form = document.getElementById('login-form') as HTMLFormElement;
const emailInput = document.getElementById('email') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;
const rememberCheckbox = document.getElementById('remember') as HTMLInputElement;
const toggleBtn = document.getElementById('toggle-password') as HTMLButtonElement;

form.addEventListener('submit', (event: Event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!validateEmail(email) || !validatePassword(password)) {
        alert('Проверьте правильность ввода.');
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
        alert('Неверные данные.');
    }
});
