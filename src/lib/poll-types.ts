import type { Timestamp } from "firebase/firestore";

export type PollOption = { id: string; text: string };

export type Poll = {
  id: string;
  question: string;
  options: Array<PollOption>;
  counts: Record<string, number>;
  createdAt: Date | null;
};

export type PollDoc = {
  question: string;
  options: Array<PollOption>;
  counts: Record<string, number>;
  createdAt: Timestamp | null;
};
