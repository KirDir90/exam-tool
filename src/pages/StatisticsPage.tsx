import { Link } from 'react-router-dom';
import { StatsPanel } from '../components/StatsPanel';
import { getSubjects } from '../content/loadTicket';

export function StatisticsPage() {
  const subjects = getSubjects();
  return (
    <div className="container page statistics-page">
      <nav className="breadcrumbs"><Link to="/">Предметы</Link><span>/</span><span>Статистика курса</span></nav>
      <section className="page-intro">
        <span className="eyebrow">Ваш прогресс</span>
        <h1>Статистика курса</h1>
        <p>Результаты прохождения билетов, последних экзаменов и накопленная статистика свободного режима.</p>
      </section>
      <StatsPanel subjects={subjects} title="Общий результат" />
      <Link className="back-link" to="/">← На главную</Link>
    </div>
  );
}
