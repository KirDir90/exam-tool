import { Link } from 'react-router-dom';

type Theme = 'light' | 'dark';

export function Header({ theme, onToggleTheme }: { theme: Theme; onToggleTheme: () => void }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/">Подготовка к экзаменам</Link>
        <div className="header-actions">
          <span className="header-caption">Учебные материалы и билеты</span>
          <button
            className="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  );
}
