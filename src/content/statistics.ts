import { useEffect, useState } from 'react';

export interface ExamResult {
  correct: number;
  total: number;
  completedAt: string;
}

export interface FreeModeResult {
  correct: number;
  answered: number;
  sessions: number;
}

export interface StudyStatistics {
  completedTickets: Record<string, string[]>;
  importantTickets: Record<string, string[]>;
  lastExams: Record<string, ExamResult>;
  freeMode: Record<string, FreeModeResult>;
}

const STORAGE_KEY = 'exam-preparation-statistics';
const EVENT_NAME = 'exam-preparation-statistics-updated';

const emptyStatistics = (): StudyStatistics => ({ completedTickets: {}, importantTickets: {}, lastExams: {}, freeMode: {} });

export function getStatistics(): StudyStatistics {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return emptyStatistics();
    const parsed = JSON.parse(stored) as Partial<StudyStatistics>;
    return {
      completedTickets: parsed.completedTickets ?? {},
      importantTickets: parsed.importantTickets ?? {},
      lastExams: parsed.lastExams ?? {},
      freeMode: parsed.freeMode ?? {},
    };
  } catch {
    return emptyStatistics();
  }
}

function saveStatistics(statistics: StudyStatistics): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(statistics));
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function useStudyStatistics(): StudyStatistics {
  const [statistics, setStatistics] = useState<StudyStatistics>(getStatistics);
  useEffect(() => {
    const update = () => setStatistics(getStatistics());
    window.addEventListener(EVENT_NAME, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(EVENT_NAME, update);
      window.removeEventListener('storage', update);
    };
  }, []);
  return statistics;
}

export function setTicketImportant(subjectId: string, ticketId: string, important: boolean): void {
  const statistics = getStatistics();
  const ids = new Set(statistics.importantTickets[subjectId] ?? []);
  if (important) ids.add(ticketId);
  else ids.delete(ticketId);
  statistics.importantTickets[subjectId] = [...ids];
  saveStatistics(statistics);
}

export function setTicketCompleted(subjectId: string, ticketId: string, completed: boolean): void {
  const statistics = getStatistics();
  const ids = new Set(statistics.completedTickets[subjectId] ?? []);
  if (completed) ids.add(ticketId);
  else ids.delete(ticketId);
  statistics.completedTickets[subjectId] = [...ids];
  saveStatistics(statistics);
}

export function saveExamResult(subjectId: string, correct: number, total: number): void {
  const statistics = getStatistics();
  statistics.lastExams[subjectId] = { correct, total, completedAt: new Date().toISOString() };
  saveStatistics(statistics);
}

export function addFreeModeAnswer(subjectId: string, isCorrect: boolean, sessionCompleted = false): void {
  const statistics = getStatistics();
  const previous = statistics.freeMode[subjectId] ?? { correct: 0, answered: 0, sessions: 0 };
  statistics.freeMode[subjectId] = {
    correct: previous.correct + (isCorrect ? 1 : 0),
    answered: previous.answered + 1,
    sessions: previous.sessions + (sessionCompleted ? 1 : 0),
  };
  saveStatistics(statistics);
}
