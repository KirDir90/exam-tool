import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Quiz } from '../components/Quiz';
import { ResourceList } from '../components/ResourceList';
import { getTheorySections, TheoryRenderer } from '../components/TheoryRenderer';
import { getSubjects, getTicket } from '../content/loadTicket';

export function TicketPage() {
  const { subjectId = '', ticketId = '' } = useParams();
  const subject = getSubjects().find((item) => item.id === subjectId);
  const ticket = getTicket(subjectId, ticketId);
  const sections = ticket ? getTheorySections(ticket.theory) : [];
  const [isTocOpen, setIsTocOpen] = useState(false);

  if (!subject || !ticket) {
    return <div className="container page"><h1>Билет не найден</h1><Link to={`/subjects/${subjectId}`}>Вернуться к предмету</Link></div>;
  }

  return (
    <div className="container page ticket-page">
      <nav className="breadcrumbs"><Link to="/">Предметы</Link><span>/</span><Link to={`/subjects/${subjectId}`}>{subject.title}</Link><span>/</span><span>{ticket.meta.title}</span></nav>
      <header className="ticket-heading"><span className="eyebrow">{subject.title} · Билет {ticket.meta.order}</span><h1>{ticket.meta.title}</h1></header>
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
      <Link className="back-link" to={`/subjects/${subjectId}`}>← Все билеты предмета</Link>
    </div>
  );
}
