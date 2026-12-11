import { useAuthStore } from './store/authStore';

function App() {
  const { login, isSuccess } = useAuthStore();

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Тест Zustand</h1>
      <p>Логин из стора: {login || 'пусто'}</p>
      <p>Статус: {isSuccess ? 'Успешно' : 'Не авторизован'}</p>
    </div>
  );
}

export default App;