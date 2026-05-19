import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ResultsChart } from "./ResultsChart";

const options = [
  { id: "a", text: "Apple" },
  { id: "b", text: "Banana" },
  { id: "c", text: "Cherry" },
];

describe("ResultsChart", () => {
  it("preserves option order", () => {
    render(<ResultsChart options={options} counts={{ a: 1, b: 5, c: 2 }} />);
    const rows = screen.getAllByTestId("result-row");
    expect(
      rows.map((r) => within(r).getByTestId("result-label").textContent),
    ).toEqual(["Apple", "Banana", "Cherry"]);
  });

  it("shows percentages and a total in aria-live", () => {
    render(<ResultsChart options={options} counts={{ a: 1, b: 3, c: 0 }} />);
    expect(screen.getByText(/25\s*%/)).toBeInTheDocument();
    expect(screen.getByText(/75\s*%/)).toBeInTheDocument();
    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("aria-live", "polite");
    expect(status.textContent).toMatch(/4 vote/);
  });

  it("renders 0% for every option when no votes", () => {
    render(<ResultsChart options={options} counts={{ a: 0, b: 0, c: 0 }} />);
    expect(screen.getAllByText(/0\s*%/)).toHaveLength(3);
  });
});
