export interface ValidationResult {
  valid: boolean;
  message: string;
}

export function validateLogin(value: string): ValidationResult {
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

export function validatePassword(value: string): ValidationResult {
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