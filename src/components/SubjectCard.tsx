import { Link } from 'react-router-dom';
import type { Subject } from '../content/types';

export function SubjectCard({ subject }: { subject: Subject }) {
  return (
    <Link className="card subject-card" to={`/subjects/${subject.id}`}>
      <span className="card-eyebrow">Предмет</span>
      <h2>{subject.title}</h2>
      {subject.description && <p>{subject.description}</p>}
      <span className="card-link">Открыть материалы <span aria-hidden="true">→</span></span>
    </Link>
  );
}
