import type { Subject } from '../content/types';
import { getTickets } from '../content/loadTicket';
import { useStudyStatistics } from '../content/statistics';

function percent(value: number, total: number): string {
  return total > 0 ? `${Math.round((value / total) * 100)}%` : '—';
}

export function StatsPanel({ subjects, title = 'Статистика' }: { subjects: Subject[]; title?: string }) {
  const statistics = useStudyStatistics();
  const rows = subjects.map((subject) => {
    const tickets = getTickets(subject.id);
    const completed = (statistics.completedTickets[subject.id] ?? []).filter((id) => tickets.some((ticket) => ticket.id === id)).length;
    return {
      subject,
      ticketCount: tickets.length,
      completed,
      exam: statistics.lastExams[subject.id],
    };
  });

  const completed = rows.reduce((sum, row) => sum + row.completed, 0);
  const ticketCount = rows.reduce((sum, row) => sum + row.ticketCount, 0);
  const examCorrect = rows.reduce((sum, row) => sum + (row.exam?.correct ?? 0), 0);
  const examTotal = rows.reduce((sum, row) => sum + (row.exam?.total ?? 0), 0);
  const isCourse = subjects.length > 1;

  return (
    <section className="stats-panel" aria-label={title}>
      <h2>{title}</h2>
      <div className="stats-grid">
        <div className="stat-item"><span>Пройдено билетов</span><strong>{completed} из {ticketCount}</strong><small>{percent(completed, ticketCount)}</small></div>
        <div className="stat-item"><span>Последние экзамены</span><strong>{examTotal ? `${examCorrect} из ${examTotal}` : 'Нет данных'}</strong><small>{percent(examCorrect, examTotal)}</small></div>
      </div>
      {isCourse && (
        <div className="stats-subject-list">
          {rows.map((row) => (
            <div className="stats-subject-row" key={row.subject.id}>
              <strong>{row.subject.title}</strong>
              <span>Билеты: {row.completed}/{row.ticketCount}</span>
              <span>Экзамен: {row.exam ? `${row.exam.correct}/${row.exam.total} (${percent(row.exam.correct, row.exam.total)})` : 'нет данных'}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
