import { useAuthStore } from '../store/authStore';
import { Button } from './Button';
import { Input } from './Input';
import { Checkbox } from './Checkbox';

export const AuthForm = () => {
  const {
    login, password, rememberSession, loginError, passwordError, isLoading, isSuccess,
    setLogin, setPassword, setRememberSession, loginAction
  } = useAuthStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAction();
  };

  if (isSuccess) {
    return (
      <div className="auth-card">
        <h2 className="auth-card__title">Успешный вход!</h2>
        <p style={{ textAlign: 'center', marginBottom: '1rem' }}>Добро пожаловать, {login}</p>
        <Button variant="primary" onClick={() => useAuthStore.getState().logout()}>
          Выйти
        </Button>
      </div>
    );
  }

  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <h2 id="auth-title" className="auth-card__title">Вход в аккаунт</h2>

      <section className="social-login" aria-label="Вход через социальные сети">
        <Button type="button" variant="social-vk" aria-label="Войти через ВКонтакте">ВКонтакте</Button>
        <Button type="button" variant="social-google" aria-label="Войти через Google">Google</Button>
        <Button type="button" variant="social-github" aria-label="Войти через GitHub">GitHub</Button>
      </section>

      <div className="auth-card__divider" role="separator" aria-label="или">или</div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <Input
          id="login"
          label="Логин"
          type="text"
          placeholder="Введите логин"
          autoComplete="username"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          error={loginError}
          required
        />
        <Input
          id="password"
          label="Пароль"
          type="password"
          placeholder="Введите пароль"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={passwordError}
          required
        />
        <Checkbox
          id="remember-session"
          label="Сохранять сессию"
          checked={rememberSession}
          onChange={(e) => setRememberSession(e.target.checked)}
        />
        <Button type="submit" variant="primary" isLoading={isLoading}>
          Войти
        </Button>
      </form>
    </section>
  );
};