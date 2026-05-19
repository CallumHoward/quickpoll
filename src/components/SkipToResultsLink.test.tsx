import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SkipToResultsLink } from "./SkipToResultsLink";

describe("SkipToResultsLink", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("is hidden before 5s and visible after", () => {
    render(<SkipToResultsLink onSkip={() => {}} />);
    expect(screen.queryByRole("button", { name: /results/i })).toBeNull();
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByRole("button", { name: /results/i })).toBeVisible();
  });

  it("calls onSkip when clicked", () => {
    const onSkip = vi.fn();
    render(<SkipToResultsLink onSkip={onSkip} />);
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    fireEvent.click(screen.getByRole("button", { name: /results/i }));
    expect(onSkip).toHaveBeenCalledTimes(1);
  });
});
