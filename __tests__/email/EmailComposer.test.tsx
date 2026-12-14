import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  state: {
    personalData: { firstName: "Test", lastName: "Person" },
    jobPosting: { jobTitle: "Entwickler", companyName: "Testfirma" },
    addTrackerEntry: vi.fn(),
  },
  testSmtpConnection: vi.fn(),
  access: "authorized",
  translate: (key: string) => key,
}));

vi.mock("@/lib/security/clientAccess", () => ({
  useServerAccess: () => mocks.access,
  refreshServerAccess: vi.fn().mockResolvedValue(undefined),
  lockServerAccess: vi.fn().mockResolvedValue(undefined),
  unlockServerAccess: vi.fn().mockResolvedValue(undefined),
}));
vi.mock("@/store/applicationStore", () => ({ useApplicationStore: () => mocks.state }));
vi.mock("@/i18n/client", () => ({ useTranslations: () => mocks.translate }));
vi.mock("@/app/actions/sendEmail", () => ({
  sendApplicationEmail: vi.fn(),
  testSmtpConnection: mocks.testSmtpConnection,
}));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

import { EmailComposer } from "@/components/features/EmailComposer";

const savedSmtp = {
  host: "smtp.example.com", port: 587, user: "user@example.com", pass: "test-password", secure: false,
};

beforeEach(() => {
  vi.clearAllMocks();
  window.localStorage.clear();
  window.dispatchEvent(new StorageEvent("storage", { key: null }));
  mocks.state.personalData = { firstName: "Test", lastName: "Person" };
  mocks.access = "authorized";
  mocks.state.jobPosting = { jobTitle: "Entwickler", companyName: "Testfirma" };
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("email draft and SMTP settings", () => {
  it("keeps local drafting usable while preventing locked server operations", () => {
    mocks.access = "locked";
    window.localStorage.setItem("jlb:smtp:config", JSON.stringify(savedSmtp));
    render(<EmailComposer />);
    fireEvent.change(screen.getByPlaceholderText("Sehr geehrte Damen und Herren..."), { target: { value: "Mein lokaler Entwurf" } });
    expect(screen.getByPlaceholderText("Sehr geehrte Damen und Herren...")).toHaveValue("Mein lokaler Entwurf");
    fireEvent.click(screen.getByRole("button", { name: "configureSmtp" }));
    expect(screen.getByRole("button", { name: "testConnection" })).toBeDisabled();
    expect(mocks.testSmtpConnection).not.toHaveBeenCalled();
  });

  it("uses restored application data for the default template and preserves an edited draft", () => {
    const view = render(<EmailComposer />);
    expect(screen.getByPlaceholderText("Bewerbung als...")).toHaveValue("Bewerbung als Entwickler – Test Person");
    mocks.state.personalData = { firstName: "Marvin", lastName: "Muster" };
    view.rerender(<EmailComposer />);
    expect(screen.getByPlaceholderText("Bewerbung als...")).toHaveValue("Bewerbung als Entwickler – Marvin Muster");
    fireEvent.change(screen.getByPlaceholderText("Sehr geehrte Damen und Herren..."), {
      target: { value: "Mein eigener E-Mail-Entwurf" },
    });
    mocks.state.jobPosting = { jobTitle: "Designer", companyName: "Andere Firma" };
    view.rerender(<EmailComposer />);
    expect(screen.getByPlaceholderText("Bewerbung als...")).toHaveValue("Bewerbung als Entwickler – Marvin Muster");
    expect(screen.getByPlaceholderText("Sehr geehrte Damen und Herren...")).toHaveValue("Mein eigener E-Mail-Entwurf");
    fireEvent.click(screen.getByRole("button", { name: "Modern" }));
    expect(screen.getByPlaceholderText("Bewerbung als...")).toHaveValue("Bewerbung: Designer bei Andere Firma – Marvin Muster");
  });

  it("restores saved SMTP settings and verifies the settings that were tested", async () => {
    window.localStorage.setItem("jlb:smtp:config", JSON.stringify(savedSmtp));
    mocks.testSmtpConnection.mockResolvedValue({ success: true });
    render(<EmailComposer />);
    fireEvent.click(screen.getByRole("button", { name: "configureSmtp" }));
    expect(screen.getByPlaceholderText("smtp.gmail.com")).toHaveValue(savedSmtp.host);
    await act(() => Promise.resolve(fireEvent.click(screen.getByRole("button", { name: "testConnection" }))));
    expect(mocks.testSmtpConnection).toHaveBeenCalledWith(savedSmtp);
    expect(screen.getByText("connected")).toBeInTheDocument();
  });

  it.each(["{", '"invalid"', '{"host":42,"port":"587"}'])(
    "recovers malformed persisted SMTP settings: %s",
    (stored) => {
      window.localStorage.setItem("jlb:smtp:config", stored);
      render(<EmailComposer />);
      fireEvent.click(screen.getByRole("button", { name: "configureSmtp" }));
      expect(screen.getByPlaceholderText("smtp.gmail.com")).toHaveValue("");
      expect(screen.getByPlaceholderText("587")).toHaveValue(587);
    },
  );

  it("shares edits between mounted composers and observes another tab's changes", () => {
    render(<><EmailComposer /><EmailComposer /></>);
    for (const button of screen.getAllByRole("button", { name: "configureSmtp" })) fireEvent.click(button);
    fireEvent.change(screen.getAllByPlaceholderText("smtp.gmail.com")[0], { target: { value: "smtp.first.example" } });
    expect(screen.getAllByPlaceholderText("smtp.gmail.com")[1]).toHaveValue("smtp.first.example");
    act(() => {
      window.localStorage.setItem("jlb:smtp:config", JSON.stringify(savedSmtp));
      window.dispatchEvent(new StorageEvent("storage", { key: "jlb:smtp:config" }));
    });
    for (const field of screen.getAllByPlaceholderText("smtp.gmail.com")) expect(field).toHaveValue(savedSmtp.host);
    act(() => {
      window.localStorage.clear();
      window.dispatchEvent(new StorageEvent("storage", { key: null }));
    });
    for (const field of screen.getAllByPlaceholderText("smtp.gmail.com")) expect(field).toHaveValue("");
  });

  it("does not mark changed settings as verified when an older connection test finishes", async () => {
    window.localStorage.setItem("jlb:smtp:config", JSON.stringify(savedSmtp));
    let finish!: (value: { success: boolean }) => void;
    const pending = new Promise<{ success: boolean }>((resolve) => { finish = resolve; });
    mocks.testSmtpConnection.mockReturnValue(pending);
    render(<EmailComposer />);
    fireEvent.click(screen.getByRole("button", { name: "configureSmtp" }));
    fireEvent.click(screen.getByRole("button", { name: "testConnection" }));
    fireEvent.change(screen.getByPlaceholderText("smtp.gmail.com"), { target: { value: "smtp.changed.example" } });
    await act(async () => {
      finish({ success: true });
      await pending;
    });
    expect(screen.queryByText("connected")).not.toBeInTheDocument();
  });

  it("keeps SMTP editing usable if the browser refuses persistence", async () => {
    render(<><EmailComposer /><EmailComposer /></>);
    for (const button of screen.getAllByRole("button", { name: "configureSmtp" })) fireEvent.click(button);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Storage full", "QuotaExceededError");
    });
    fireEvent.change(screen.getAllByPlaceholderText("smtp.gmail.com")[0], { target: { value: "smtp.session.example" } });
    await waitFor(() => { expect(screen.getAllByPlaceholderText("smtp.gmail.com")[1]).toHaveValue("smtp.session.example"); });
  });
});
