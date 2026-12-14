export interface Answer {
  id: number;
  value: string;
  correct: boolean;
}

export interface Question {
  id: number;
  libelle: string;
  theme?: string;
  type?: string;
  status?: string;
  civilisation?: string;
  building?: string;
  fileUrl?: string | null;
  authorUsername?: string;
  answers?: Answer[];
  explication?: string | null;
  createdAt?: string;
  /** Any update, status changes included (database trigger). */
  modifiedAt?: string;
  /** Last edit of the content: who and when (null if never edited). */
  editedByUsername?: string | null;
  editedAt?: string | null;
}
