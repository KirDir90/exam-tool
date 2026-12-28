import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';
import { SnowCanvas } from '../components/SnowCanvas';
import { Lanterns } from '../components/Lanterns';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark');

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <SnowCanvas />
      <Lanterns />
      <div className="snow-vignette" />
      <main><Outlet /></main>
<footer className="site-footer"><div className="container">Подготовка к экзаменам</div></footer>
    </>
  );
}
