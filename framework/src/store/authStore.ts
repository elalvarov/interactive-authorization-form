import { create } from 'zustand';

// Типы
export interface ValidationResult {
  valid: boolean;
  message: string;
}

interface AuthState {
  login: string;
  password: string;
  rememberSession: boolean;
  loginError: string;
  passwordError: string;
  isLoading: boolean;
  isSuccess: boolean;
  
  setLogin: (value: string) => void;
  setPassword: (value: string) => void;
  setRememberSession: (value: boolean) => void;
  loginAction: () => void;
  logout: () => void;
}

const VALID_CREDENTIALS = {
  login: 'bOtan',
  password: '123456789brains',
};

const validateLogin = (value: string): ValidationResult => {
  if (!value.trim()) return { valid: false, message: 'Введите логин' };
  if (value.length < 3) return { valid: false, message: 'Логин должен быть не короче 3 символов' };
  if (!/^[a-zA-Z0-9_]+$/.test(value)) return { valid: false, message: 'Только латиница, цифры и _' };
  return { valid: true, message: '' };
};

const validatePassword = (value: string): ValidationResult => {
  if (!value) return { valid: false, message: 'Введите пароль' };
  if (value.length < 8) return { valid: false, message: 'Пароль должен быть не короче 8 символов' };
  if (!/[a-zA-Z]/.test(value) || !/\d/.test(value)) return { valid: false, message: 'Пароль должен содержать буквы и цифры' };
  return { valid: true, message: '' };
};

export const useAuthStore = create<AuthState>((set, get) => ({
  login: localStorage.getItem('auth:lastLogin') || '',
  password: '',
  rememberSession: localStorage.getItem('auth:rememberSession') === 'true',
  loginError: '',
  passwordError: '',
  isLoading: false,
  isSuccess: false,

  setLogin: (value) => {
    set({ login: value, loginError: '', isSuccess: false });
  },

  setPassword: (value) => {
    set({ password: value, passwordError: '', isSuccess: false });
  },

  setRememberSession: (value) => {
    set({ rememberSession: value });
  },

  loginAction: () => {
    const { login, password, rememberSession } = get();
    
    const loginRes = validateLogin(login);
    const passRes = validatePassword(password);

    if (!loginRes.valid || !passRes.valid) {
      set({
        loginError: loginRes.message,
        passwordError: passRes.message,
      });
      return;
    }

    set({ isLoading: true });

    setTimeout(() => {
      const isCredentialsValid = login === VALID_CREDENTIALS.login && password === VALID_CREDENTIALS.password;

      if (isCredentialsValid) {
        localStorage.setItem('auth:lastLogin', login);
        localStorage.setItem('auth:rememberSession', String(rememberSession));
        
        set({ 
          isLoading: false, 
          isSuccess: true,
          loginError: '',
          passwordError: ''
        });
      } else {
        set({
          isLoading: false,
          passwordError: 'Неверный логин или пароль',
        });
      }
    }, 800);
  },

  logout: () => {
    set({ isSuccess: false, password: '' });
  },
}));