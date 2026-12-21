import type { Question, Resource, Subject, TicketContent, TicketMeta } from './types';
import questionCounts from './questionCounts.generated.json';

const subjectFiles = import.meta.glob<{ default: { subjects: Subject[] } }>(
  '../../content/subjects.json',
  { eager: true },
);

const ticketFiles = import.meta.glob<{ default: TicketMeta }>(
  '../../content/**/ticket.json',
  { eager: true },
);

const questionFiles = import.meta.glob<{ questions: Question[] }>(
  '../../content/**/questions.json',
  { import: 'default' },
);

const resourceFiles = import.meta.glob<{ resources: Resource[] }>(
  '../../content/**/resources.json',
  { import: 'default' },
);

const markdownFiles = import.meta.glob<string>(
  '../../content/**/**/*.md',
  { query: '?raw', import: 'default' },
);

export function getSubjects(): Subject[] {
  const file = subjectFiles['../../content/subjects.json'];
  return file?.default.subjects ?? [];
}

export function getTickets(subjectId: string): TicketMeta[] {
  const prefix = `../../content/${subjectId}/tickets/`;
  return Object.entries(ticketFiles)
    .filter(([path]) => path.startsWith(prefix))
    .map(([, module]) => module.default)
    .sort((a, b) => a.order - b.order);
}

export function getSubjectQuestionCount(subjectId: string): number {
  const counts = questionCounts as Record<string, Record<string, number>>;
  return Object.values(counts[subjectId] ?? {}).reduce((total, count) => total + count, 0);
}

export async function getTicket(subjectId: string, ticketId: string): Promise<TicketContent | null> {
  const base = `../../content/${subjectId}/tickets/${ticketId}/`;
  const meta = ticketFiles[`${base}ticket.json`]?.default;
  const loadQuestions = questionFiles[`${base}questions.json`];
  const loadResources = resourceFiles[`${base}resources.json`];
  const loadTheory = markdownFiles[`${base}theory.md`];

  if (!meta || !loadTheory) return null;

  const [theory, questionsData, resourcesData] = await Promise.all([
    loadTheory(),
    loadQuestions ? loadQuestions() : Promise.resolve(null),
    loadResources ? loadResources() : Promise.resolve(null),
  ]);

  return {
    meta,
    theory,
    questions: questionsData?.questions ?? [],
    resources: resourcesData?.resources ?? [],
  };
}

export async function getSubjectQuestions(subjectId: string): Promise<Question[]> {
  const tickets = getTickets(subjectId);
  const loadedQuestions = await Promise.all(
    tickets.map(async (ticket) => {
      const path = `../../content/${subjectId}/tickets/${ticket.id}/questions.json`;
      const loadQuestions = questionFiles[path];
      if (!loadQuestions) return [];
      const data = await loadQuestions();
      return (data.questions ?? []).map((question) => ({
        ...question,
        id: `${ticket.id}-${question.id}`,
      }));
    }),
  );
  return loadedQuestions.flat();
}
