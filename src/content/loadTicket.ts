import type { Question, Resource, Subject, TicketContent, TicketMeta } from './types';

const subjectFiles = import.meta.glob<{ default: { subjects: Subject[] } }>(
  '../../content/subjects.json',
  { eager: true },
);

const jsonFiles = import.meta.glob<{ default: unknown }>(
  '../../content/**/**/*.json',
  { eager: true },
);

const markdownFiles = import.meta.glob<{ default: string }>(
  '../../content/**/**/*.md',
  { eager: true, query: '?raw' },
);

export function getSubjects(): Subject[] {
  const file = subjectFiles['../../content/subjects.json'];
  return file?.default.subjects ?? [];
}

export function getTickets(subjectId: string): TicketMeta[] {
  const prefix = `../../content/${subjectId}/tickets/`;
  return Object.entries(jsonFiles)
    .filter(([path]) => path.startsWith(prefix) && path.endsWith('/ticket.json'))
    .map(([, module]) => module.default as TicketMeta)
    .sort((a, b) => a.order - b.order);
}

export function getTicket(subjectId: string, ticketId: string): TicketContent | null {
  const base = `../../content/${subjectId}/tickets/${ticketId}/`;
  const readJson = <T,>(name: string): T | null => {
    const entry = jsonFiles[`${base}${name}`];
    return entry ? (entry.default as T) : null;
  };

  const meta = readJson<TicketMeta>('ticket.json');
  const questionsData = readJson<{ questions: Question[] }>('questions.json');
  const resourcesData = readJson<{ resources: Resource[] }>('resources.json');
  const theory = markdownFiles[`${base}theory.md`]?.default;

  if (!meta || theory === undefined) return null;

  return {
    meta,
    theory,
    questions: questionsData?.questions ?? [],
    resources: resourcesData?.resources ?? [],
  };
}

export function getSubjectQuestions(subjectId: string): Question[] {
  return getTickets(subjectId).flatMap((ticket) => {
    const content = getTicket(subjectId, ticket.id);
    return (content?.questions ?? []).map((question) => ({
      ...question,
      id: `${ticket.id}-${question.id}`,
    }));
  });
}
