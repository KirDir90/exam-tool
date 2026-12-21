import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { TicketCard } from '../components/TicketCard';
import { StatsPanel } from '../components/StatsPanel';
import { useStudyStatistics } from '../content/statistics';
import { getSubjects, getSubjectQuestionCount, getTickets } from '../content/loadTicket';

export function SubjectPage() {
  const { subjectId = '' } = useParams();
  const navigate = useNavigate();
  const subject = getSubjects().find((item) => item.id === subjectId);
  const tickets = getTickets(subjectId);
  const questionCount = getSubjectQuestionCount(subjectId);
  const statistics = useStudyStatistics();
  const [quantityMode, setQuantityMode] = useState('5');
  const [customQuantity, setCustomQuantity] = useState('');
  const [ticketFilter, setTicketFilter] = useState('all');

  if (!subject) return <div className="container page"><h1>Предмет не найден</h1><Link to="/">На главную</Link></div>;

  const presets = [5, 10, 15, 20].filter((count) => count < questionCount);
  const selectedQuantity = quantityMode === 'custom' ? Number(customQuantity) : quantityMode === 'all' ? questionCount : Number(quantityMode);
  const quantityIsValid = Number.isInteger(selectedQuantity) && selectedQuantity > 0 && selectedQuantity <= questionCount;
  const completedTicketIds = statistics.completedTickets[subjectId] ?? [];
  const filteredTickets = tickets.filter((ticket) => {
    const completed = completedTicketIds.includes(ticket.id);
    return ticketFilter === 'all' || (ticketFilter === 'completed' && completed) || (ticketFilter === 'incomplete' && !completed);
  });

  return (
    <div className="container page">
      <nav className="breadcrumbs"><Link to="/">Предметы</Link><span>/</span><span>{subject.title}</span></nav>
      <section className="page-intro">
        <span className="eyebrow">Предмет</span>
        <h1>{subject.title}</h1>
        <p>{subject.description}</p>
      </section>
      <section className="exam-launcher" aria-labelledby="exam-launcher-title">
        <div>
          <span className="eyebrow">Тренировка</span>
          <h2 id="exam-launcher-title">Тренировочный экзамен</h2>
          <p>Случайная подборка вопросов из всех билетов предмета. Всего доступно: {questionCount}.</p>
        </div>
        {questionCount > 0 ? (
          <div className="exam-controls">
            <label htmlFor="exam-quantity">Количество вопросов</label>
            <select id="exam-quantity" value={quantityMode} onChange={(event) => setQuantityMode(event.target.value)}>
              {presets.map((count) => <option key={count} value={String(count)}>{count} вопросов</option>)}
              {questionCount <= 5 && <option value={String(questionCount)}>Все вопросы ({questionCount})</option>}
              {questionCount > 0 && <option value="all">Все вопросы ({questionCount})</option>}
              <option value="custom">Ввести вручную</option>
            </select>
            {quantityMode === 'custom' && (
              <input
                aria-label="Своё количество вопросов"
                type="number"
                min="1"
                max={questionCount}
                value={customQuantity}
                onChange={(event) => setCustomQuantity(event.target.value)}
                placeholder={`От 1 до ${questionCount}`}
              />
            )}
            <button className="button" type="button" disabled={!quantityIsValid} onClick={() => navigate(`/subjects/${subjectId}/exam?count=${selectedQuantity}`)}>Начать экзамен</button>
            <button className="button button-secondary" type="button" onClick={() => navigate(`/subjects/${subjectId}/free`)}>Свободный режим</button>
          </div>
        ) : (
          <p className="muted">В этом предмете пока нет вопросов для экзамена.</p>
        )}
      </section>
      <StatsPanel subjects={[subject]} title="Статистика предмета" />
      {tickets.length > 0 ? (
        <>
          <div className="ticket-filter">
            <label htmlFor="ticket-filter">Показать билеты</label>
            <select id="ticket-filter" value={ticketFilter} onChange={(event) => setTicketFilter(event.target.value)}>
              <option value="all">Все</option>
              <option value="completed">Изученные</option>
              <option value="incomplete">Не изученные</option>
            </select>
          </div>
          {filteredTickets.length > 0 ? (
            <section className="ticket-list" aria-label="Экзаменационные билеты">
              {filteredTickets.map((ticket) => <TicketCard key={ticket.id} subjectId={subjectId} ticket={ticket} />)}
            </section>
          ) : (
            <div className="empty-state"><p>Билетов в этой категории пока нет.</p></div>
          )}
        </>
      ) : (
        <div className="empty-state"><h2>Билеты пока не добавлены</h2><p>Список появится здесь после подготовки материалов.</p></div>
      )}
    </div>
  );
}
