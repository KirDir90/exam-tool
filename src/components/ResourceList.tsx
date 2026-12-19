import type { Resource } from '../content/types';

const labels: Record<Resource['type'], string> = {
  course: 'Курс',
  video: 'Видео',
  article: 'Статья',
};

export function ResourceList({ resources }: { resources: Resource[] }) {
  if (resources.length === 0) return <p className="muted">Дополнительные материалы пока не добавлены.</p>;

  return (
    <ul className="resource-list">
      {resources.map((resource) => (
        <li className="resource-item" key={resource.id}>
          <div className="resource-meta"><span>{labels[resource.type]}</span><span>{resource.author}</span></div>
          <a href={resource.url} target="_blank" rel="noreferrer">{resource.title} <span aria-hidden="true">↗</span></a>
          <p>{resource.description}</p>
        </li>
      ))}
    </ul>
  );
}
