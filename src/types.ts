export type QuestionType = 'multiple' | 'text';

export interface Question {
  id: string;
  question: string;
  options?: string[];
  correctAnswer?: string; // somente o administrador acessa; nunca exposta ao cliente via leitura direta
  type: QuestionType;
  order: number;
  createdAt: any;
  updatedBy?: string;
}

export interface Progress {
  uid: string;
  currentQuestionIndex: number;
  answers: Record<string, string>;
  completed: boolean;
  updatedAt: any;
}

export type LockState = 'locked' | 'unlocked';

export interface MetaConfig {
  lockState: LockState;
  lockUpdatedAt: any;
  updatedBy?: string;
}

export interface AdminUser {
  uid: string;
  email: string | null;
  isAdmin: boolean;
}
