import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getSubjectQuestions, getSubjects } from '../content/loadTicket';
import { addFreeModeAnswer, useStudyStatistics } from '../content/statistics';
import type { Question } from '../content/types';

function shuffleQuestions(items: Question[]): Question[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function percentage(correct: number, answered: number): string {
  return answered > 0 ? `${Math.round((correct / answered) * 100)}%` : '—';
}

export function FreeModePage() {
  const { subjectId = '' } = useParams();
  const subject = getSubjects().find((item) => item.id === subjectId);
  const statistics = useStudyStatistics();
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);
    setAllQuestions([]);
    setQuestions([]);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
    setAnsweredCount(0);

    getSubjectQuestions(subjectId)
      .then((loadedQuestions) => {
        if (!cancelled) {
          setAllQuestions(loadedQuestions);
          setQuestions(shuffleQuestions(loadedQuestions));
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
  }, [subjectId]);

  if (!subject) {
    return <div className="container page"><h1>Предмет не найден</h1><Link to="/">На главную</Link></div>;
  }

  const startNewSession = () => {
    setQuestions(shuffleQuestions(allQuestions));
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
    setAnsweredCount(0);
  };

  if (loading) {
    return <div className="container page"><p className="muted">Загрузка вопросов…</p></div>;
  }

  if (loadError) {
    return <div className="container page"><h1>Не удалось загрузить вопросы</h1><p className="muted">Попробуйте обновить страницу.</p><Link className="back-link" to={`/subjects/${subjectId}`}>← К предмету</Link></div>;
  }

  if (questions.length === 0) {
    return (
      <div className="container page">
        <Link className="back-link" to={`/subjects/${subjectId}`}>← К предмету</Link>
        <div className="empty-state"><h2>Пока нет вопросов</h2><p>Добавленные вопросы появятся здесь.</p></div>
      </div>
    );
  }

  const isFinished = currentIndex >= questions.length;
  const question = questions[Math.min(currentIndex, questions.length - 1)];
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.correctAnswer;
  const previousStats = statistics.freeMode[subjectId] ?? { correct: 0, answered: 0, sessions: 0 };
  const incorrectCount = answeredCount - correctCount;
  const totalIncorrect = previousStats.answered - previousStats.correct;

  return (
    <div className="container page free-mode-page">
      <nav className="breadcrumbs"><Link to="/">Предметы</Link><span>/</span><Link to={`/subjects/${subjectId}`}>{subject.title}</Link><span>/</span><span>Свободный режим</span></nav>
      <section className="page-intro">
        <span className="eyebrow">Тренировка без ограничений</span>
        <h1>Свободный режим</h1>
        <p>Случайные вопросы из всех билетов. Каждый вопрос встречается не более одного раза за сессию.</p>
      </section>
      <section className="stats-panel free-mode-statistics" aria-label="Статистика свободного режима">
        <h2>Статистика свободного режима</h2>
        <div className="stats-grid">
          <div className="stat-item"><span>Правильно</span><strong>{previousStats.correct}</strong></div>
          <div className="stat-item"><span>Неправильно</span><strong>{totalIncorrect}</strong></div>
          <div className="stat-item"><span>Доля правильных</span><strong>{percentage(previousStats.correct, previousStats.answered)}</strong></div>
        </div>
        <p className="muted">Статистика обновляется после каждого ответа, включая незавершённые сессии.</p>
      </section>
      {isFinished ? (
        <section className="empty-state free-mode-finished">
          <h2>Вопросы закончились!</h2>
          <p>В этой сессии: правильно — {correctCount}, неправильно — {incorrectCount}, доля правильных — {percentage(correctCount, answeredCount)}.</p>
          <button className="button" type="button" onClick={startNewSession}>Начать новую сессию</button>
          <Link className="back-link" to={`/subjects/${subjectId}`}>Вернуться к предмету</Link>
        </section>
      ) : (
        <section className="free-question-card">
          <div className="free-mode-progress">Вопрос {currentIndex + 1} из {questions.length}</div>
          <div className="free-mode-progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={currentIndex + 1}>
            <div style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }} />
          </div>
          <fieldset className="question">
            <div className="question-title">{question.question}</div>
            <div className="answer-list">
              {question.options.map((option, optionIndex) => (
                <label
                  className={`answer-option${isAnswered && optionIndex === question.correctAnswer ? ' answer-correct' : ''}${isAnswered && selectedAnswer === optionIndex && !isCorrect ? ' answer-wrong' : ''}`}
                  key={optionIndex}
                >
                  <input
                    type="radio"
                    name={question.id}
                    value={optionIndex}
                    checked={selectedAnswer === optionIndex}
                    disabled={isAnswered}
                    onChange={() => setSelectedAnswer(optionIndex)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {isAnswered && (
              <div className="free-mode-feedback" role="status">
                <strong>{isCorrect ? 'Верно!' : 'Неверно.'}</strong>
                {!isCorrect && <p>Правильный ответ: {question.options[question.correctAnswer]}</p>}
                <p>{question.explanation}</p>
              </div>
            )}
          </fieldset>
          {isAnswered && (
            <button className="button" type="button" onClick={() => {
              const nextCorrect = correctCount + (isCorrect ? 1 : 0);
              const nextAnswered = answeredCount + 1;
              setCorrectCount(nextCorrect);
              setAnsweredCount(nextAnswered);
              addFreeModeAnswer(subjectId, isCorrect, currentIndex + 1 === questions.length);
              setCurrentIndex((index) => index + 1);
              setSelectedAnswer(null);
            }}>
              {currentIndex + 1 === questions.length ? 'Завершить сессию' : 'Следующий вопрос'}
            </button>
          )}
        </section>
      )}
    </div>
  );
}
