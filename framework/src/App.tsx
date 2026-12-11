import { AuthForm } from './components/AuthForm';

function App() {
  return (
    <>
      <header className="page-header">
        <h1 className="page-header__title">Сквозной проект</h1>
        <p className="page-header__subtitle">Форма авторизации (React)</p>
      </header>

      <main className="page-main">
        <AuthForm />
      </main>

      <footer className="page-footer">
        <p className="page-footer__text">
          Нужна помощь? <a href="mailto:support@skvoznoyproekt.com" className="page-footer__link">support@skvoznoyproekt.com</a>
        </p>
      </footer>
    </>
  );
}

export default App;