import { describe, expect, it } from "vitest";
import { newId } from "./poll-id";

describe("newId", () => {
  it("returns a 10-char URL-safe id", () => {
    const id = newId();
    expect(id).toMatch(/^[A-Za-z0-9_-]{10}$/);
  });

  it("returns distinct values across 1000 calls", () => {
    const ids = new Set(Array.from({ length: 1000 }, () => newId()));
    expect(ids.size).toBe(1000);
  });
});
