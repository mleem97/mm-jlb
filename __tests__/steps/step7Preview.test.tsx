import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ApplicationState } from "@/types/application";
import { createInitialState } from "@/store/initialState";

const preview = vi.hoisted(() => ({ state: {} as ApplicationState }));
vi.mock("@/store/applicationStore", () => ({
  useApplicationStore: <T,>(selector: (state: ApplicationState) => T) => selector(preview.state),
}));

import { LivePreview } from "@/app/(builder)/phases/steps/layout/LivePreview";

beforeEach(() => {
  preview.state = createInitialState();
  preview.state.personalData.firstName = "Test";
  preview.state.layoutConfig.showPhoto = true;
});
afterEach(cleanup);

describe("layout preview component identity", () => {
  it("updates names, colors and zoom without remounting photo and section elements", () => {
    const view = render(<LivePreview zoom={100} />);
    const photo = screen.getByText("Foto");
    const heading = screen.getByText("Berufserfahrung");
    preview.state = {
      ...preview.state,
      personalData: { ...preview.state.personalData, firstName: "Geändert" },
      layoutConfig: { ...preview.state.layoutConfig, primaryColor: "#112233" },
    };
    view.rerender(<LivePreview zoom={125} />);
    expect(screen.getByText("Foto")).toBe(photo);
    expect(screen.getByText("Berufserfahrung")).toBe(heading);
    expect(photo).toHaveStyle({ color: "#112233" });
    expect(screen.getByText("Geändert")).toBeInTheDocument();
    expect(view.container.firstElementChild).toHaveStyle({ transform: "scale(1.25)" });
  });
});
