import {
  doc,
  increment,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { getDb } from "./firebase";
import { newId } from "./poll-id";
import type { Poll, PollDoc, PollOption } from "./poll-types";

const COLLECTION = "polls";

export type CreatePollInput = { question: string; options: Array<string> };

export async function createPoll(input: CreatePollInput): Promise<string> {
  const question = input.question.trim();
  if (!question) throw new Error("Question must not be empty");
  if (question.length > 280) throw new Error("Question is too long");

  const texts = input.options.map((t) => t.trim()).filter(Boolean);
  if (texts.length < 2) throw new Error("Poll needs at least 2 options");
  if (texts.length > 10) throw new Error("Poll allows at most 10 options");

  const options: Array<PollOption> = texts.map((text) => ({
    id: newId(6),
    text,
  }));
  const counts = Object.fromEntries(options.map((o) => [o.id, 0]));
  const id = newId(10);

  await setDoc(doc(getDb(), COLLECTION, id), {
    question,
    options,
    counts,
    createdAt: serverTimestamp(),
  });
  return id;
}

export async function voteOnPoll(
  pollId: string,
  optionId: string,
): Promise<void> {
  const db = getDb();
  const ref = doc(db, COLLECTION, pollId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists()) throw new Error("Poll not found");
    const data = snap.data() as PollDoc;
    const known = data.options.some((o) => o.id === optionId);
    if (!known) throw new Error("Unknown option");
    tx.update(ref, { [`counts.${optionId}`]: increment(1) });
  });
}

export function subscribePoll(
  pollId: string,
  cb: (poll: Poll | null) => void,
): () => void {
  const ref = doc(getDb(), COLLECTION, pollId);
  return onSnapshot(ref, (snap) => {
    if (!snap.exists()) {
      cb(null);
      return;
    }
    const data = snap.data() as PollDoc;
    cb({
      id: pollId,
      question: data.question,
      options: data.options,
      counts: data.counts,
      createdAt: data.createdAt ? data.createdAt.toDate() : null,
    });
  });
}
