import { Link } from 'react-router-dom';
import type { TicketMeta } from '../content/types';
import { useStudyStatistics, setTicketImportant } from '../content/statistics';

export function TicketCard({ subjectId, ticket }: { subjectId: string; ticket: TicketMeta }) {
  const statistics = useStudyStatistics();
  const important = statistics.importantTickets[subjectId]?.includes(ticket.id) ?? false;
  const completed = statistics.completedTickets[subjectId]?.includes(ticket.id) ?? false;

  return (
    <article className={`card ticket-card${important ? ' is-important' : ''}${completed ? ' is-completed' : ''}`}>
      <div className="ticket-card-meta">
        <span className="ticket-number">Билет {ticket.order}</span>
        {completed && <span className="ticket-completed-label">✓ Изучен</span>}
        <button
          className={`ticket-important-toggle${important ? ' is-active' : ''}`}
          type="button"
          aria-pressed={important}
          aria-label={important ? 'Убрать отметку важности' : 'Отметить билет как важный'}
          onClick={() => setTicketImportant(subjectId, ticket.id, !important)}
        >
          {important ? '★ Важно' : '☆ Отметить важным'}
        </button>
      </div>
      <h2>{ticket.title}</h2>
      <Link className="card-link" to={`/subjects/${subjectId}/tickets/${ticket.id}`}>Перейти к билету <span aria-hidden="true">→</span></Link>
    </article>
  );
}
