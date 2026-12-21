import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { saveExamResult } from '../content/statistics';
import { Quiz } from '../components/Quiz';
import { getSubjects, getSubjectQuestions } from '../content/loadTicket';
import type { Question } from '../content/types';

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
  const requestedCount = Number(searchParams.get('count'));
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);
    setQuestions([]);

    getSubjectQuestions(subjectId)
      .then((allQuestions) => {
        if (!cancelled) {
          if (Number.isInteger(requestedCount) && requestedCount > 0 && requestedCount <= allQuestions.length) {
            setQuestions(shuffleQuestions(allQuestions).slice(0, requestedCount));
          }
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [subjectId, requestedCount]);

  if (!subject) {
    return <div className="container page"><h1>Предмет не найден</h1><Link to="/">На главную</Link></div>;
  }

  if (loading) {
    return <div className="container page"><p className="muted">Загрузка вопросов…</p></div>;
  }

  if (loadError) {
    return <div className="container page"><h1>Не удалось загрузить вопросы</h1><p className="muted">Попробуйте обновить страницу.</p><Link className="back-link" to={`/subjects/${subjectId}`}>← Вернуться к предмету</Link></div>;
  }

  if (!Number.isInteger(requestedCount) || requestedCount < 1 || questions.length !== requestedCount) {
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
