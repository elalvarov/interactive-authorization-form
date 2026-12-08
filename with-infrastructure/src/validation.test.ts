import { describe, it, expect } from 'vitest';
import { validateLogin, validatePassword } from './validation';

describe('validateLogin', () => {
  it('возвращает ошибку, если логин пустой', () => {
    const result = validateLogin('');
    expect(result.valid).toBe(false);
    expect(result.message).toBe('Введите логин');
  });

  it('возвращает ошибку, если логин короче 3 символов', () => {
    const result = validateLogin('ab');
    expect(result.valid).toBe(false);
    expect(result.message).toContain('не короче 3');
  });

  it('возвращает ошибку, если логин содержит недопустимые символы', () => {
    const result = validateLogin('ab-c');
    expect(result.valid).toBe(false);
    expect(result.message).toBe('Только латиница, цифры и _');
  });

  it('возвращает успех для корректного логина', () => {
    const result = validateLogin('bOtan_123');
    expect(result.valid).toBe(true);
    expect(result.message).toBe('');
  });
});

describe('validatePassword', () => {
  it('возвращает ошибку, если пароль пустой', () => {
    const result = validatePassword('');
    expect(result.valid).toBe(false);
    expect(result.message).toBe('Введите пароль');
  });

  it('возвращает ошибку, если пароль короче 8 символов', () => {
    const result = validatePassword('abc1');
    expect(result.valid).toBe(false);
    expect(result.message).toContain('не короче 8');
  });

  it('возвращает ошибку, если нет цифр', () => {
    const result = validatePassword('abcdefgh');
    expect(result.valid).toBe(false);
    expect(result.message).toBe('Пароль должен содержать буквы и цифры');
  });

  it('возвращает ошибку, если нет букв', () => {
    const result = validatePassword('12345678');
    expect(result.valid).toBe(false);
    expect(result.message).toBe('Пароль должен содержать буквы и цифры');
  });

  it('возвращает успех для корректного пароля', () => {
    const result = validatePassword('123456789brains');
    expect(result.valid).toBe(true);
    expect(result.message).toBe('');
  });
});