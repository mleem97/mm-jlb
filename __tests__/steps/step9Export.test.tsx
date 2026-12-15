import React, { type ReactNode } from "react";
import { act, cleanup, render, renderHook, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ApplicationState } from "@/types/application";
import { createInitialState } from "@/store/initialState";

const mocks = vi.hoisted(() => ({
  state: {} as ApplicationState,
  addTrackerEntry: vi.fn(),
  downloadJson: vi.fn(),
  success: vi.fn(), error: vi.fn(),
  translate: (key: string) => key,
}));
vi.mock("@/i18n/client", () => ({ useTranslations: () => mocks.translate }));
vi.mock("@/store/applicationStore", () => ({
  useApplicationStore: Object.assign(() => ({ ...mocks.state, addTrackerEntry: mocks.addTrackerEntry }), { getState: () => mocks.state }),
}));
vi.mock("@/lib/export/jsonExport", () => ({ downloadJson: mocks.downloadJson }));
vi.mock("@/lib/export/zipExport", () => ({ downloadZip: vi.fn() }));
vi.mock("sonner", () => ({ toast: { success: mocks.success, error: mocks.error } }));
vi.mock("motion/react", () => ({ m: {
  section: ({ children }: { children: ReactNode }) => <section>{children}</section>,
} }));

import { AtsCheckSection } from "@/app/(builder)/phases/steps/export/AtsCheckSection";
import { useExportController } from "@/app/(builder)/phases/steps/export/useExportController";

beforeEach(() => { vi.clearAllMocks(); mocks.state = createInitialState(); });
afterEach(cleanup);

describe("export review", () => {
  it("recalculates the ATS feedback after application data changes", () => {
    mocks.state.layoutConfig.fontSize = 10;
    const view = render(<AtsCheckSection />);
    expect(screen.getByText(/Schriftgröße 10pt ist zu klein/)).toBeInTheDocument();
    mocks.state = { ...mocks.state, layoutConfig: { ...mocks.state.layoutConfig, fontSize: 12 } };
    view.rerender(<AtsCheckSection />);
    expect(screen.getByText(/Schriftgröße 12pt ist gut lesbar/)).toBeInTheDocument();
    expect(screen.queryByText(/Schriftgröße 10pt ist zu klein/)).not.toBeInTheDocument();
  });

  it("records a successful local download as a draft instead of claiming email delivery", async () => {
    mocks.state.exportConfig.format = "json";
    const { result } = renderHook(useExportController);
    await act(async () => { await result.current.handleExport(); });
    expect(mocks.downloadJson).toHaveBeenCalledWith(mocks.state);
    expect(mocks.addTrackerEntry).toHaveBeenCalledWith(expect.objectContaining({ status: "entwurf", exportFormat: "json" }));
    expect(mocks.error).not.toHaveBeenCalled();
    expect(result.current.isExporting).toBe(false);
  });

  it("does not create a tracker entry if the download fails", async () => {
    mocks.state.exportConfig.format = "json";
    mocks.downloadJson.mockImplementationOnce(() => { throw new Error("Download failed"); });
    const { result } = renderHook(useExportController);
    await act(async () => { await result.current.handleExport(); });
    expect(mocks.addTrackerEntry).not.toHaveBeenCalled();
    expect(mocks.error).toHaveBeenCalledWith("Download failed");
    expect(result.current.isExporting).toBe(false);
  });
});
