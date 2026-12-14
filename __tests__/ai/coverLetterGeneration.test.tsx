import React, { type ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
// Type-only SDK contract; useCompletion is fully mocked below and makes no AI calls.
import type { UseCompletionOptions } from "@ai-sdk/react"; // nosemgrep: ai.typescript.detect-vercel-ai.detect-vercel-ai

const mocks = vi.hoisted(() => ({
  complete: vi.fn(),
  completionOptions: null as UseCompletionOptions | null,
  setCoverLetter: vi.fn(),
  toastError: vi.fn(),
  translate: (key: string) => key,
}));

vi.mock("@ai-sdk/react", () => ({
  useCompletion: (options: UseCompletionOptions) => {
    mocks.completionOptions = options;
    return { complete: mocks.complete, isLoading: false, error: undefined };
  },
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/i18n/client", () => ({ useTranslations: () => mocks.translate }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: mocks.toastError } }));
vi.mock("motion/react", () => ({
  AnimatePresence: ({ children }: { children: ReactNode }) => children,
  m: {
    div: ({ children, className }: { children?: ReactNode; className?: string }) => (
      <div className={className}>{children}</div>
    ),
  },
}));
vi.mock("@/store/applicationStore", () => ({
  useApplicationStore: () => ({
    personalData: { firstName: "Test", lastName: "Person" },
    jobPosting: { jobTitle: "Entwickler", companyName: "Testfirma" },
    workExperience: [],
    skills: [],
    education: [],
    coverLetter: null,
    coverLetterMeta: null,
    lastSaved: null,
    setJobPosting: vi.fn(),
    setCoverLetter: mocks.setCoverLetter,
    setCoverLetterMeta: vi.fn(),
  }),
}));

import Step6CoverLetter from "@/app/(builder)/phases/steps/Step6CoverLetter";

const generatedLetter = "## Einleitung\nSehr geehrte Testfirma,\n\n## Hauptteil\nIch bringe Erfahrung mit TypeScript mit.\n\n## Schluss\nIch freue mich auf ein Gespräch.";

beforeEach(() => {
  vi.clearAllMocks();
  window.localStorage.clear();
  window.dispatchEvent(new StorageEvent("storage", { key: null }));
  mocks.complete.mockImplementation((prompt: string) => {
    mocks.completionOptions?.onFinish?.(prompt, generatedLetter);
    return Promise.resolve(generatedLetter);
  });
});

afterEach(cleanup);

describe("cover letter generation", () => {
  it("generates with key-free Ollama and preserves the generated sections when saving", async () => {
    window.localStorage.setItem("jlb:ai:provider", "ollama");
    window.localStorage.setItem("jlb:ai:model", "llama3.3");
    window.localStorage.setItem("jlb:ai:baseURL", "http://ollama:11434/v1");
    render(<Step6CoverLetter />);
    fireEvent.click(screen.getByRole("button", { name: /subStepCoverLetter/ }));
    fireEvent.click(screen.getByRole("button", { name: "ai" }));
    await act(() => Promise.resolve(fireEvent.click(screen.getByRole("button", { name: "generate" }))));
    expect(mocks.complete).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({
      body: expect.objectContaining({ provider: "ollama", apiKey: "", baseURL: "http://ollama:11434/v1" }),
    }));
    expect(mocks.completionOptions?.streamProtocol).toBe("data");
    fireEvent.click(screen.getByRole("button", { name: "saveParamsAndContinue" }));
    expect(mocks.setCoverLetter).toHaveBeenCalledWith(expect.objectContaining({
      mode: "ai",
      introduction: "Sehr geehrte Testfirma,",
      mainBody: "Ich bringe Erfahrung mit TypeScript mit.",
      closing: "Ich freue mich auf ein Gespräch.",
    }));
    expect(mocks.toastError).not.toHaveBeenCalled();
  });

  it("continues requiring an API key for hosted providers", async () => {
    render(<Step6CoverLetter />);
    fireEvent.click(screen.getByRole("button", { name: /subStepCoverLetter/ }));
    fireEvent.click(screen.getByRole("button", { name: "ai" }));
    await act(() => Promise.resolve(fireEvent.click(screen.getByRole("button", { name: "generate" }))));
    expect(mocks.complete).not.toHaveBeenCalled();
    expect(mocks.toastError).toHaveBeenCalledWith("apiKeyMissing", expect.any(Object));
  });
});
