import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ZipImportResult } from "@/lib/importers/zipImporter";
import { createInitialState } from "@/store/initialState";

const mocks = vi.hoisted(() => ({
  readImportFile: vi.fn(), persistImportedAttachments: vi.fn(), savePdfAttachment: vi.fn(),
  importApplicationData: vi.fn(), addAttachment: vi.fn(), resetApplication: vi.fn(), push: vi.fn(),
  error: vi.fn(), success: vi.fn(),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mocks.push }) }));
vi.mock("sonner", () => ({ toast: { error: mocks.error, success: mocks.success, warning: vi.fn() } }));
vi.mock("@/store/applicationStore", () => ({ useApplicationStore: { getState: () => ({
  importApplicationData: mocks.importApplicationData, addAttachment: mocks.addAttachment,
  resetApplication: mocks.resetApplication, attachments: [],
}) } }));
vi.mock("@/app/(builder)/phases/welcome/readImportFile", () => ({ readImportFile: mocks.readImportFile }));
vi.mock("@/app/(builder)/phases/welcome/attachmentImport", () => ({ persistImportedAttachments: mocks.persistImportedAttachments }));
vi.mock("@/app/(builder)/phases/welcome/savePdfAttachment", () => ({ savePdfAttachment: mocks.savePdfAttachment }));

import { useWelcomeImport } from "@/app/(builder)/phases/welcome/useWelcomeImport";

function imported(): ZipImportResult {
  return { data: { version: "1.0.0", personalData: createInitialState().personalData }, attachmentFiles: [], warnings: [] };
}

beforeEach(() => {
  vi.resetAllMocks();
  localStorage.clear();
  mocks.readImportFile.mockResolvedValue(imported());
  mocks.persistImportedAttachments.mockResolvedValue({ data: imported().data, warnings: [] });
});
afterEach(cleanup);

describe("welcome import transactions", () => {
  it("retains the current draft and enables retry when attachment persistence fails", async () => {
    mocks.persistImportedAttachments.mockRejectedValueOnce(new Error("Disk unavailable"));
    const { result } = renderHook(useWelcomeImport);
    await act(async () => { await result.current.importFile("application", new File(["zip"], "application.zip")); });
    expect(mocks.importApplicationData).not.toHaveBeenCalled();
    expect(mocks.push).not.toHaveBeenCalled();
    expect(mocks.error).toHaveBeenCalledWith("Import fehlgeschlagen", { description: "Disk unavailable" });
    expect(result.current.state.busy).toBe(false);
    await act(async () => { await result.current.importFile("application", new File(["zip"], "retry.zip")); });
    expect(mocks.importApplicationData).toHaveBeenCalledTimes(1);
    expect(mocks.push).toHaveBeenCalledWith("/phases/persoenliche-daten");
  });

  it("prevents overlapping file selections from replacing a draft twice", async () => {
    let finishRead: (value: ZipImportResult) => void = () => undefined;
    mocks.readImportFile.mockReturnValueOnce(new Promise((resolve) => { finishRead = resolve; }));
    const { result } = renderHook(useWelcomeImport);
    let first: Promise<void> = Promise.resolve();
    act(() => { first = result.current.importFile("application", new File(["zip"], "first.zip")); });
    await act(async () => { await result.current.importFile("application", new File(["zip"], "second.zip")); });
    expect(mocks.readImportFile).toHaveBeenCalledTimes(1);
    await act(async () => { finishRead(imported()); await first; });
    expect(mocks.importApplicationData).toHaveBeenCalledTimes(1);
    expect(result.current.state.busy).toBe(false);
  });
});
