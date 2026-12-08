'use strict';

/* константы */

// Тип для результата валидации
interface ValidationResult {
  valid: boolean;
  message: string;
}

// Тип для учётных данных
interface Credentials {
  login: string;
  password: string;
}

// верная пара логин-пароль
const VALID_CREDENTIALS: Credentials = {
  login: 'bOtan',
  password: '123456789brains',
};

// Ключи для локального хранилища
const STORAGE_KEYS = {
  lastLogin: 'auth:lastLogin',
  rememberSession: 'auth:rememberSession',
} as const;

const form = document.getElementById('auth-form') as HTMLFormElement;
const loginInput = document.getElementById('login') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;
const rememberCheckbox = document.getElementById('remember-session') as HTMLInputElement;
const submitBtn = document.getElementById('submit-btn') as HTMLButtonElement;
const loginError = document.getElementById('login-error') as HTMLSpanElement;
const passwordError = document.getElementById('password-error') as HTMLSpanElement;

/* функции */

/*
 * Валидация логина
 * Требования: непустой, минимум 3 символа, только латиница/цифры/_
 */
function validateLogin(value: string): ValidationResult {
  if (!value.trim()) {
    return { valid: false, message: 'Введите логин' };
  }
  if (value.length < 3) {
    return { valid: false, message: 'Логин должен быть не короче 3 символов' };
  }
  if (!/^[a-zA-Z0-9_]+$/.test(value)) {
    return { valid: false, message: 'Только латиница, цифры и _' };
  }
  return { valid: true, message: '' };
}

/*
 * Валидация пароля
 * Требования: минимум 8 символов, хотя бы одна буква и одна цифра
 */
function validatePassword(value: string): ValidationResult {
  if (!value) {
    return { valid: false, message: 'Введите пароль' };
  }
  if (value.length < 8) {
    return { valid: false, message: 'Пароль должен быть не короче 8 символов' };
  }
  if (!/[a-zA-Z]/.test(value) || !/\d/.test(value)) {
    return { valid: false, message: 'Пароль должен содержать буквы и цифры' };
  }
  return { valid: true, message: '' };
}

/* Показать/скрыть ошибку у поля */
function setFieldError(input: HTMLInputElement, errorEl: HTMLElement, message: string) {
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
  } else {
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
  }
}

/* Переключить состояние загрузки кнопки */
function setLoading(isLoading: boolean) {
  if (isLoading) {
    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Вход...';
  } else {
    submitBtn.classList.remove('is-loading');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Войти';
  }
}

/* Сохранить логин в локальном хранилище */
function saveLogin(login: string, remember: boolean) {
  try {
    localStorage.setItem(STORAGE_KEYS.lastLogin, login);
    localStorage.setItem(STORAGE_KEYS.rememberSession, String(remember));
  } catch (e) {
    console.warn('Не удалось сохранить данные:', e);
  }
}

/* Восстановить сохранённый логин при загрузке страницы */
function restoreLogin() {
  try {
    const savedLogin = localStorage.getItem(STORAGE_KEYS.lastLogin);
    const savedRemember = localStorage.getItem(STORAGE_KEYS.rememberSession);

    if (savedLogin && savedRemember === 'true') {
      loginInput.value = savedLogin;
      rememberCheckbox.checked = true;
    }
  } catch (e) {
    console.warn('Не удалось восстановить данные:', e);
  }
}

/* Создать одну снежинку и запустить её падение */
function createSnowflake() {
  const flake = document.createElement('span');
  flake.className = 'snowflake';
  flake.textContent = '❄';
  flake.style.left = Math.random() * 100 + 'vw';
  flake.style.fontSize = 10 + Math.random() * 14 + 'px';
  const duration = 4 + Math.random() * 4;
  flake.style.animationDuration = duration + 's';

  document.body.appendChild(flake);

  setTimeout(() => flake.remove(), duration * 1000);
}

/* Запустить снегопад на сколько-нибудь секунд */
function startSnowfall(durationMs = 5000) {
  const interval = setInterval(createSnowflake, 120);
  setTimeout(() => clearInterval(interval), durationMs);
}

// валидация логина при вводе
const handleLoginInput = () => {
  const result = validateLogin(loginInput.value);
  setFieldError(loginInput, loginError, loginInput.value ? result.message : '');
};

// валидация пароля при вводе
const handlePasswordInput = () => {
  const result = validatePassword(passwordInput.value);
  setFieldError(passwordInput, passwordError, passwordInput.value ? result.message : '');
};

// Обработка отправки формы
const handleSubmit = (event: SubmitEvent) => {
  event.preventDefault();

  const loginResult = validateLogin(loginInput.value);
  const passwordResult = validatePassword(passwordInput.value);

  setFieldError(loginInput, loginError, loginResult.message);
  setFieldError(passwordInput, passwordError, passwordResult.message);

  if (!loginResult.valid || !passwordResult.valid) {
    return;
  }

  // Показываем загрузку
  setLoading(true);

  // типа запрос к серверу
  setTimeout(() => {
    setLoading(false);

    const isCredentialsValid =
      loginInput.value === VALID_CREDENTIALS.login &&
      passwordInput.value === VALID_CREDENTIALS.password;

    if (isCredentialsValid) {
      saveLogin(loginInput.value, rememberCheckbox.checked);

      loginError.textContent = '';
      passwordError.textContent = '';
      alert('Успешный вход! Добро пожаловать, ' + loginInput.value);

      startSnowfall(4000);
    } else {
      passwordInput.setAttribute('aria-invalid', 'true');
      passwordError.textContent = 'Неверный логин или пароль';
    }
  }, 800);
};

// Пасхалочка Ctrl+Shift+S — снегопад
const handleEasterEgg = (event: KeyboardEvent) => {
  if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 's') {
    event.preventDefault();
    startSnowfall(6000);
  }
};

function init() {
  restoreLogin();

  loginInput.addEventListener('input', handleLoginInput);
  passwordInput.addEventListener('input', handlePasswordInput);
  form.addEventListener('submit', handleSubmit);
  document.addEventListener('keydown', handleEasterEgg);
}

document.addEventListener('DOMContentLoaded', init);
