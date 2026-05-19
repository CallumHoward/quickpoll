import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PollOptions } from "./PollOptions";

const options = [
  { id: "a", text: "Apple" },
  { id: "b", text: "Banana" },
];

describe("PollOptions", () => {
  it("renders an accessible radiogroup labelled by the question", () => {
    render(
      <>
        <h1 id="q">Favourite fruit?</h1>
        <PollOptions
          options={options}
          questionId="q"
          disabled={false}
          onSelect={() => {}}
        />
      </>,
    );
    const group = screen.getByRole("radiogroup", { name: "Favourite fruit?" });
    expect(group).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(2);
  });

  it("fires onSelect with the option id on click", async () => {
    const onSelect = vi.fn();
    render(
      <PollOptions
        options={options}
        questionId="q"
        disabled={false}
        onSelect={onSelect}
      />,
    );
    await userEvent.click(screen.getByRole("radio", { name: "Banana" }));
    expect(onSelect).toHaveBeenCalledWith("b");
  });

  it("disables every radio when disabled", () => {
    render(
      <PollOptions
        options={options}
        questionId="q"
        disabled
        onSelect={() => {}}
      />,
    );
    for (const r of screen.getAllByRole("radio")) {
      expect(r).toBeDisabled();
    }
  });
});
