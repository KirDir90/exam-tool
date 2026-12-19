import { SubjectCard } from '../components/SubjectCard';
import { getSubjects } from '../content/loadTicket';

export function HomePage() {
  const subjects = getSubjects();
  return (
    <div className="container page">
      <section className="page-intro">
        <span className="eyebrow">Экзаменационная подготовка</span>
        <h1>Выберите предмет</h1>
        <p>Теория, экзаменационные билеты, проверочные вопросы и дополнительные материалы в одном месте.</p>
      </section>
      <section className="subject-grid" aria-label="Список предметов">
        {subjects.map((subject) => <SubjectCard key={subject.id} subject={subject} />)}
      </section>
    </div>
  );
}
