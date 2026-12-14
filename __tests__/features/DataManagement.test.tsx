import React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  resetApplication: vi.fn(),
  clearApplications: vi.fn(),
  clearAttachments: vi.fn(),
  transaction: vi.fn(),
  success: vi.fn(),
  error: vi.fn(),
}));

vi.mock("@/store/applicationStore", () => ({
  useApplicationStore: (selector: (store: { resetApplication: () => void }) => unknown) => selector({ resetApplication: mocks.resetApplication }),
}));
vi.mock("@/lib/db/applicationDb", () => ({
  applicationDb: {
    applications: { clear: mocks.clearApplications },
    attachments: { clear: mocks.clearAttachments },
    transaction: mocks.transaction,
  },
}));
vi.mock("@/i18n/client", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("sonner", () => ({ toast: { success: mocks.success, error: mocks.error } }));

import { DataManagement } from "@/components/features/DataManagement";

beforeEach(() => {
  vi.resetAllMocks();
  window.localStorage.clear();
  mocks.clearApplications.mockResolvedValue(undefined);
  mocks.clearAttachments.mockResolvedValue(undefined);
  mocks.transaction.mockImplementation(async (_mode, _applications, _attachments, run: () => Promise<void>) => run());
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function confirmDeletion() {
  render(<DataManagement />);
  fireEvent.click(screen.getByRole("button", { name: "deleteAll" }));
  fireEvent.change(screen.getByLabelText("deleteConfirmLabel"), { target: { value: "deleteConfirmInput" } });
  fireEvent.click(screen.getByRole("button", { name: "deleteFinal" }));
}

describe("data deletion failure reporting", () => {
  it("reports an IndexedDB failure, clears credentials where possible and keeps the dialog available for retry", async () => {
    mocks.clearApplications.mockRejectedValue(new Error("IndexedDB unavailable"));
    window.localStorage.setItem("jlb:ai:apiKey", "private-key");
    window.localStorage.setItem("jlb:smtp:config", "private-smtp-settings");
    confirmDeletion();
    await waitFor(() => { expect(mocks.error).toHaveBeenCalledWith("deleteFailed"); });
    expect(mocks.success).not.toHaveBeenCalled();
    expect(window.localStorage.getItem("jlb:ai:apiKey")).toBeNull();
    expect(window.localStorage.getItem("jlb:smtp:config")).toBeNull();
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "deleteFinal" })).toBeEnabled();
  });

  it("does not announce success when localStorage deletion fails", async () => {
    window.localStorage.setItem("jlb:ai:apiKey", "private-key");
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => { throw new Error("Storage blocked"); });
    confirmDeletion();
    await waitFor(() => { expect(mocks.error).toHaveBeenCalledWith("deleteFailed"); });
    expect(mocks.clearApplications).toHaveBeenCalledOnce();
    expect(mocks.clearAttachments).toHaveBeenCalledOnce();
    expect(mocks.success).not.toHaveBeenCalled();
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });
});
