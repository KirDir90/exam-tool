import { Link, useParams } from 'react-router-dom';
import { TicketCard } from '../components/TicketCard';
import { getSubjects, getTickets } from '../content/loadTicket';

export function SubjectPage() {
  const { subjectId = '' } = useParams();
  const subject = getSubjects().find((item) => item.id === subjectId);
  const tickets = getTickets(subjectId);

  if (!subject) return <div className="container page"><h1>Предмет не найден</h1><Link to="/">На главную</Link></div>;

  return (
    <div className="container page">
      <nav className="breadcrumbs"><Link to="/">Предметы</Link><span>/</span><span>{subject.title}</span></nav>
      <section className="page-intro">
        <span className="eyebrow">Предмет</span>
        <h1>{subject.title}</h1>
        <p>{subject.description}</p>
      </section>
      {tickets.length > 0 ? (
        <section className="ticket-list" aria-label="Экзаменационные билеты">
          {tickets.map((ticket) => <TicketCard key={ticket.id} subjectId={subjectId} ticket={ticket} />)}
        </section>
      ) : (
        <div className="empty-state"><h2>Билеты пока не добавлены</h2><p>Список появится здесь после подготовки материалов.</p></div>
      )}
    </div>
  );
}
