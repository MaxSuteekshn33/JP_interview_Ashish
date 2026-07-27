export interface Topic {
  id: string;
  number: string; // e.g. "1.1"
  title: string;
  concept: string;
  bridge?: string;
  interviewQuestions?: string[];
  advancedQuestions?: string[];
  sampleAnswer?: { q: string; a: string };
}

export interface TechQuestion {
  id: string;
  category: string;
  track: "Wholesale" | "Private Bank" | "Corporate Finance" | "Accounting" | "Banking" | "Current Affairs";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  question: string;
  answer?: string;
}

export interface BehaviouralQuestion {
  id: string;
  category: string;
  question: string;
  anchor?: string;
  guidance: string;
}

export interface ResumeItem {
  id: string;
  title: string;
  role: string;
  claim: string;
  translation: string;
  skills: string[];
  questions: { q: string; guidance: string }[];
}

export interface StudyDay {
  day: string;
  focus: string;
  tasks: string[];
}
