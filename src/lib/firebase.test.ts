import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("firebase client", () => {
  beforeEach(() => vi.resetModules());
  afterEach(() => vi.unstubAllEnvs());

  it("throws a descriptive error when API key env is missing", async () => {
    vi.stubEnv("VITE_FIREBASE_API_KEY", "");
    const { getDb } = await import("./firebase");
    expect(() => getDb()).toThrow(/VITE_FIREBASE_API_KEY/);
  });

  it("returns the same Firestore instance on repeated calls", async () => {
    vi.stubEnv("VITE_FIREBASE_API_KEY", "k");
    vi.stubEnv("VITE_FIREBASE_AUTH_DOMAIN", "a");
    vi.stubEnv("VITE_FIREBASE_PROJECT_ID", "p");
    vi.stubEnv("VITE_FIREBASE_APP_ID", "app");
    const { getDb } = await import("./firebase");
    expect(getDb()).toBe(getDb());
  });
});
