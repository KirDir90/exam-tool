import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Quiz } from '../components/Quiz';
import { ResourceList } from '../components/ResourceList';
import { getTheorySections, TheoryRenderer } from '../components/TheoryRenderer';
import { getSubjects, getTicket, getTickets } from '../content/loadTicket';
import type { TicketContent } from '../content/types';
import { setTicketCompleted, useStudyStatistics } from '../content/statistics';

export function TicketPage() {
  const { subjectId = '', ticketId = '' } = useParams();
  const subject = getSubjects().find((item) => item.id === subjectId);
  const [ticket, setTicket] = useState<TicketContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isTocOpen, setIsTocOpen] = useState(false);
  const statistics = useStudyStatistics();

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setTicket(null);
    setIsTocOpen(false);

    getTicket(subjectId, ticketId)
      .then((loadedTicket) => {
        if (!cancelled) setTicket(loadedTicket);
      })
      .catch(() => {
        if (!cancelled) setTicket(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [subjectId, ticketId]);

  const tickets = getTickets(subjectId);
  const ticketIndex = tickets.findIndex((item) => item.id === ticketId);
  const previousTicket = ticketIndex > 0 ? tickets[ticketIndex - 1] : null;
  const nextTicket = ticketIndex >= 0 && ticketIndex < tickets.length - 1 ? tickets[ticketIndex + 1] : null;
  const sections = ticket ? getTheorySections(ticket.theory) : [];
  const isCompleted = (statistics.completedTickets[subjectId] ?? []).includes(ticketId);

  const renderTicketNavigation = () => (
    <nav className="ticket-navigation" aria-label="Навигация между билетами">
      {previousTicket ? (
        <Link className="ticket-navigation-link ticket-navigation-previous" to={`/subjects/${subjectId}/tickets/${previousTicket.id}`}>
          <span aria-hidden="true">←</span> Предыдущий билет
        </Link>
      ) : <span className="ticket-navigation-link is-disabled" aria-disabled="true">← Предыдущий билет</span>}
      {nextTicket ? (
        <Link className="ticket-navigation-link ticket-navigation-next" to={`/subjects/${subjectId}/tickets/${nextTicket.id}`}>
          Следующий билет <span aria-hidden="true">→</span>
        </Link>
      ) : <span className="ticket-navigation-link is-disabled" aria-disabled="true">Следующий билет →</span>}
    </nav>
  );

  if (!subject) {
    return <div className="container page"><h1>Предмет не найден</h1><Link to="/">На главную</Link></div>;
  }

  if (isLoading) {
    return <div className="container page"><p className="muted">Загрузка билета...</p></div>;
  }

  if (!ticket) {
    return <div className="container page"><h1>Билет не найден</h1><Link to={`/subjects/${subjectId}`}>Вернуться к предмету</Link></div>;
  }

  return (
    <div className="container page ticket-page">
      <nav className="breadcrumbs"><Link to="/">Предметы</Link><span>/</span><Link to={`/subjects/${subjectId}`}>{subject.title}</Link><span>/</span><span>{ticket.meta.title}</span></nav>
      {renderTicketNavigation()}
      <header className="ticket-heading"><span className="eyebrow">{subject.title} · Билет {ticket.meta.order}</span><h1>{ticket.meta.title}</h1></header>
      <label className="ticket-completion ticket-page-completion">
        <input type="checkbox" checked={isCompleted} onChange={(event) => setTicketCompleted(subjectId, ticketId, event.target.checked)} />
        <span>Билет пройден</span>
      </label>
      <button className="toc-toggle" type="button" onClick={() => setIsTocOpen(true)} aria-label="Открыть содержание" aria-expanded={isTocOpen} aria-controls="ticket-toc-panel" />
      {isTocOpen && <button className="toc-backdrop" type="button" aria-label="Закрыть содержание" onClick={() => setIsTocOpen(false)} />}
      <nav id="ticket-toc-panel" className={`ticket-toc-panel${isTocOpen ? ' is-open' : ''}`} aria-label="Навигация по билету" aria-hidden={!isTocOpen}>
        <div className="toc-panel-heading">
          <strong>Содержание билета</strong>
          <button type="button" onClick={() => setIsTocOpen(false)} aria-label="Закрыть">×</button>
        </div>
        {sections.map((section) => <a key={section.id} href={`#${section.id}`} onClick={() => setIsTocOpen(false)}>{section.title}</a>)}
        <a href="#ticket-resources" onClick={() => setIsTocOpen(false)}>Дополнительные материалы</a>
        <a href="#ticket-quiz" onClick={() => setIsTocOpen(false)}>Проверьте себя</a>
      </nav>
      <TheoryRenderer content={ticket.theory} />
      <section id="ticket-resources" className="content-section"><h2>Дополнительные материалы</h2><ResourceList resources={ticket.resources} /></section>
      <section id="ticket-quiz" className="content-section"><h2>Проверьте себя</h2><Quiz questions={ticket.questions} /></section>
      {renderTicketNavigation()}
      <Link className="back-link" to={`/subjects/${subjectId}`}>← Все билеты предмета</Link>
    </div>
  );
}
