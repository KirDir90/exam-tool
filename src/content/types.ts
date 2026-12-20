export interface Subject {
  id: string;
  title: string;
  description?: string;
  tickets?: string[];
}

export interface TicketMeta {
  id: string;
  title: string;
  order: number;
  important?: boolean;
}

export interface Question {
  id: string;
  type: 'single-choice';
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Resource {
  id: string;
  title: string;
  author: string;
  type: 'course' | 'video' | 'article';
  url: string;
  description: string;
}

export interface TicketContent {
  meta: TicketMeta;
  theory: string;
  questions: Question[];
  resources: Resource[];
}
