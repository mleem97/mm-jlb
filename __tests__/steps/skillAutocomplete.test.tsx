import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { AutocompleteInput } from "@/app/(builder)/phases/steps/skills/autocomplete-input";

vi.mock("motion/react", () => import("./motion-mock"));
afterEach(cleanup);

describe("skill autocomplete keyboard interaction", () => {
  it("does not add a skill while an IME composition is being confirmed", () => {
    const add = vi.fn();
    render(<AutocompleteInput suggestions={["React"]} existingNames={[]} onAdd={add} placeholder="Skill" />);
    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "Re" } });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Enter", isComposing: true });
    expect(add).not.toHaveBeenCalled();
    expect(input).toHaveValue("Re");
    fireEvent.keyDown(input, { key: "Enter", isComposing: false });
    expect(add).toHaveBeenCalledWith("React");
    expect(input).toHaveValue("");
  });

  it("handles a highlighted option disappearing and falls back to typed text", () => {
    const add = vi.fn();
    const { rerender } = render(<AutocompleteInput suggestions={["React", "React Native"]} existingNames={[]} onAdd={add} placeholder="Skill" />);
    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "Re" } });
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(input).toHaveAttribute("aria-activedescendant");
    rerender(<AutocompleteInput suggestions={["React"]} existingNames={[]} onAdd={add} placeholder="Skill" />);
    expect(input).not.toHaveAttribute("aria-activedescendant");
    fireEvent.keyDown(input, { key: "Enter" });
    expect(add).toHaveBeenCalledWith("Re");
  });

  it("lets users select by click and closes its accessible list when tabbing away", () => {
    const add = vi.fn();
    render(<AutocompleteInput suggestions={["React"]} existingNames={[]} onAdd={add} placeholder="Skill" />);
    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "Re" } });
    expect(input).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("option", { name: "React" }));
    expect(add).toHaveBeenCalledWith("React");
    fireEvent.change(input, { target: { value: "Re" } });
    fireEvent.keyDown(input, { key: "Tab" });
    expect(input).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});
