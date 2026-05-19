import { beforeEach, describe, expect, it, vi } from "vitest";

// In-memory store keyed by doc path
const store = new Map<string, Record<string, unknown>>();

const docRef = (path: string) => ({ path });

// Mock ./firebase
vi.mock("./firebase", () => ({
  getDb: () => ({ _db: true }),
}));

// Track onSnapshot handlers for manual triggering
const snapshotHandlers = new Map<
  string,
  (snap: { exists: () => boolean; data: () => unknown }) => void
>();

vi.mock("firebase/firestore", () => {
  return {
    doc: (_db: unknown, collection: string, id: string) =>
      docRef(`${collection}/${id}`),

    setDoc: vi.fn(
      async (ref: { path: string }, data: Record<string, unknown>) => {
        store.set(ref.path, data);
      },
    ),

    runTransaction: vi.fn(
      async (_db: unknown, fn: (tx: unknown) => Promise<void>) => {
        const tx = {
          get: async (ref: { path: string }) => {
            const data = store.get(ref.path);
            return {
              exists: () => data !== undefined,
              data: () => data,
            };
          },
          update: (ref: { path: string }, updates: Record<string, unknown>) => {
            const current = store.get(ref.path) ?? {};
            // resolve dot-notation updates and FieldValue increments
            const merged = { ...current };
            for (const [key, val] of Object.entries(updates)) {
              if (key.includes(".")) {
                const [top, sub] = key.split(".");
                const parent =
                  (merged[top] as Record<string, number> | undefined) ?? {};
                const increment =
                  val && typeof val === "object" && "__increment" in val
                    ? (val as { __increment: number }).__increment
                    : 0;
                merged[top] = {
                  ...parent,
                  [sub]: (parent[sub] ?? 0) + increment,
                };
              } else {
                merged[key] = val;
              }
            }
            store.set(ref.path, merged);
          },
        };
        await fn(tx);
      },
    ),

    onSnapshot: vi.fn(
      (
        ref: { path: string },
        handler: (snap: { exists: () => boolean; data: () => unknown }) => void,
      ) => {
        snapshotHandlers.set(ref.path, handler);
        // fire immediately with current state
        const data = store.get(ref.path);
        handler({
          exists: () => data !== undefined,
          data: () => data,
        });
        return () => {
          snapshotHandlers.delete(ref.path);
        };
      },
    ),

    increment: vi.fn((n: number) => ({ __increment: n })),

    serverTimestamp: vi.fn(() => null),
  };
});

// Import after mocks are in place
const { createPoll, voteOnPoll, subscribePoll } = await import("./poll-store");

describe("poll-store", () => {
  beforeEach(() => {
    store.clear();
    snapshotHandlers.clear();
  });

  it("createPoll rejects fewer than 2 options", async () => {
    await expect(
      createPoll({ question: "Valid question?", options: ["Only one"] }),
    ).rejects.toThrow(/at least 2/i);
  });

  it("createPoll rejects empty question", async () => {
    await expect(
      createPoll({ question: "   ", options: ["A", "B"] }),
    ).rejects.toThrow(/question/i);
  });

  it("createPoll returns a 10-char URL-safe id and stores doc with counts=0", async () => {
    const id = await createPoll({
      question: "Pick one?",
      options: ["Alpha", "Beta"],
    });

    // 10 chars, URL-safe alphabet
    expect(id).toHaveLength(10);
    expect(id).toMatch(/^[A-Za-z0-9_-]{10}$/);

    // doc stored in our in-memory map
    const docData = store.get(`polls/${id}`);
    expect(docData).toBeDefined();

    const counts = (docData as { counts: Record<string, number> }).counts;
    const options = (
      docData as { options: Array<{ id: string; text: string }> }
    ).options;

    // every option count initialised to 0
    for (const opt of options) {
      expect(counts[opt.id]).toBe(0);
    }
  });

  it("voteOnPoll rejects unknown optionId", async () => {
    const id = await createPoll({
      question: "Pick?",
      options: ["A", "B"],
    });

    await expect(voteOnPoll(id, "nonexistent")).rejects.toThrow(/option/i);
  });

  it("subscribePoll calls cb(null) for missing doc and returns an unsubscribe fn", () => {
    const cb = vi.fn();
    const unsub = subscribePoll("does-not-exist", cb);

    expect(cb).toHaveBeenCalledWith(null);
    expect(typeof unsub).toBe("function");
  });
});
