import { Link } from 'react-router-dom';
import type { TicketMeta } from '../content/types';

export function TicketCard({ subjectId, ticket }: { subjectId: string; ticket: TicketMeta }) {
  return (
    <Link className="card ticket-card" to={`/subjects/${subjectId}/tickets/${ticket.id}`}>
      <span className="ticket-number">Билет {ticket.order}</span>
      <h2>{ticket.title}</h2>
      <span className="card-link">Перейти к билету <span aria-hidden="true">→</span></span>
    </Link>
  );
}
