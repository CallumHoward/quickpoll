import { beforeEach, describe, expect, it } from "vitest";
import { getVotedOption, markVoted } from "./voted-storage";

describe("voted-storage", () => {
  beforeEach(() => localStorage.clear());

  it("returns null when nothing stored", () => {
    expect(getVotedOption("poll-1")).toBeNull();
  });

  it("round-trips an option id", () => {
    markVoted("poll-1", "opt-a");
    expect(getVotedOption("poll-1")).toBe("opt-a");
  });

  it("isolates polls", () => {
    markVoted("poll-1", "opt-a");
    expect(getVotedOption("poll-2")).toBeNull();
  });
});
