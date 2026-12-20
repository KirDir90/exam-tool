import { useState } from 'react';
import type { Question } from '../content/types';

export function Quiz({ questions, onComplete }: { questions: Question[]; onComplete?: (correct: number, total: number) => void }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState(false);

  if (questions.length === 0) {
    return <p className="muted">Для этого билета тест пока не добавлен.</p>;
  }

  const score = questions.filter((question) => answers[question.id] === question.correctAnswer).length;

  return (
    <section className="quiz" aria-label="Тест по билету">
      {questions.map((question, index) => {
        const selected = answers[question.id];
        const isCorrect = selected === question.correctAnswer;
        return (
          <fieldset className="question" key={question.id}>
            <div className="question-title">{index + 1}. {question.question}</div>
            <div className="answer-list">
              {question.options.map((option, optionIndex) => (
                <label className={`answer-option${checked && optionIndex === question.correctAnswer ? ' answer-correct' : ''}${checked && selected === optionIndex && !isCorrect ? ' answer-wrong' : ''}`} key={optionIndex}>
                  <input
                    type="radio"
                    name={question.id}
                    value={optionIndex}
                    checked={selected === optionIndex}
                    disabled={checked}
                    onChange={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            {checked && <p className="explanation"><strong>{isCorrect ? 'Верно.' : 'Неверно.'}</strong> {question.explanation}</p>}
          </fieldset>
        );
      })}
      {!checked ? (
        <button className="button" type="button" disabled={Object.keys(answers).length !== questions.length} onClick={() => { setChecked(true); onComplete?.(score, questions.length); }}>Проверить ответы</button>
      ) : (
        <div className="quiz-result" role="status">
          <strong>Результат: {score} из {questions.length}</strong>
          <button className="button button-secondary" type="button" onClick={() => { setAnswers({}); setChecked(false); }}>Пройти ещё раз</button>
        </div>
      )}
    </section>
  );
}
