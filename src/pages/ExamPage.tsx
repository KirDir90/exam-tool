import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { saveExamResult } from '../content/statistics';
import { Quiz } from '../components/Quiz';
import { getSubjects, getSubjectQuestions } from '../content/loadTicket';

function shuffleQuestions<T,>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

export function ExamPage() {
  const { subjectId = '' } = useParams();
  const [searchParams] = useSearchParams();
  const subject = getSubjects().find((item) => item.id === subjectId);
  const allQuestions = getSubjectQuestions(subjectId);
  const requestedCount = Number(searchParams.get('count'));
  const [questions] = useState(() => shuffleQuestions(allQuestions).slice(0, requestedCount));

  if (!subject) {
    return <div className="container page"><h1>Предмет не найден</h1><Link to="/">На главную</Link></div>;
  }

  if (!Number.isInteger(requestedCount) || requestedCount < 1 || requestedCount > allQuestions.length) {
    return <div className="container page"><h1>Не удалось начать экзамен</h1><p className="muted">Указано некорректное количество вопросов.</p><Link className="back-link" to={`/subjects/${subjectId}`}>← Вернуться к предмету</Link></div>;
  }

  return (
    <div className="container page exam-page">
      <nav className="breadcrumbs"><Link to="/">Предметы</Link><span>/</span><Link to={`/subjects/${subjectId}`}>{subject.title}</Link><span>/</span><span>Тренировочный экзамен</span></nav>
      <header className="ticket-heading">
        <span className="eyebrow">{subject.title}</span>
        <h1>Тренировочный экзамен</h1>
        <p>{questions.length} вопросов · Вопросы выбраны случайным образом из билетов предмета.</p>
      </header>
      <Quiz questions={questions} onComplete={(correct, total) => saveExamResult(subjectId, correct, total)} />
      <Link className="back-link" to={`/subjects/${subjectId}`}>← Вернуться к списку билетов</Link>
    </div>
  );
}
