import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach } from 'vitest';
import { AuthForm } from './AuthForm';
import { useAuthStore } from '../store/authStore';

describe('AuthForm', () => {
  beforeEach(() => {
    useAuthStore.setState({
      login: '',
      password: '',
      rememberSession: false,
      loginError: '',
      passwordError: '',
      isLoading: false,
      isSuccess: false,
    });
  });

  it('рендерит форму авторизации', () => {
    render(<AuthForm />);
    expect(screen.getByText('Вход в аккаунт')).toBeInTheDocument();
    expect(screen.getByLabelText('Логин')).toBeInTheDocument();
    expect(screen.getByLabelText('Пароль')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Войти$/ })).toBeInTheDocument();
  });

  it('показывает ошибки при пустом вводе', async () => {
    const user = userEvent.setup();
    render(<AuthForm />);

    // Кликаем по кнопке Войти, не заполняя поля
    await user.click(screen.getByRole('button', { name: /^Войти$/ }));

    // Ожидаем появления текстов ошибок
    expect(await screen.findByText('Введите логин')).toBeInTheDocument();
    expect(await screen.findByText('Введите пароль')).toBeInTheDocument();
  });

  it('показывает ошибку при неверных данных', async () => {
    const user = userEvent.setup();
    render(<AuthForm />);

    await user.type(screen.getByLabelText('Логин'), 'wrongLogin');
    await user.type(screen.getByLabelText('Пароль'), 'wrongPassword123');
    await user.click(screen.getByRole('button', { name: /^Войти$/ }));

    expect(await screen.findByText('Неверный логин или пароль')).toBeInTheDocument();
  });

  it('успешно авторизует при верных данных', async () => {
    const user = userEvent.setup();
    render(<AuthForm />);

    await user.type(screen.getByLabelText('Логин'), 'bOtan');
    await user.type(screen.getByLabelText('Пароль'), '123456789brains');
    await user.click(screen.getByRole('button', { name: /^Войти$/ }));

    // Ждем появления экрана успеха
    expect(await screen.findByText('Успешный вход!')).toBeInTheDocument();
    expect(await screen.findByText(/Добро пожаловать, bOtan/i)).toBeInTheDocument();
  });
});