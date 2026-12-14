import React, { type ReactNode } from "react";
import { act, fireEvent, screen } from "@testing-library/react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  translate: (key: string) => key,
  complete: vi.fn(),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/i18n/client", () => ({ useTranslations: () => mocks.translate }));
vi.mock("@/lib/db/applicationDb", () => ({ applicationDb: { applications: { put: vi.fn().mockResolvedValue(undefined) } } }));
vi.mock("@ai-sdk/react", () => ({
  useCompletion: () => ({ complete: mocks.complete, isLoading: false, error: undefined }),
}));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock("motion/react", () => {
  function Container({ children, className }: { children?: ReactNode; className?: string }) {
    return <div className={className}>{children}</div>;
  }
  return {
    AnimatePresence: ({ children }: { children: ReactNode }) => children,
    m: { div: Container },
    motion: { div: Container },
  };
});

import { BuilderHydrationGate } from "@/app/(builder)/BuilderHydrationGate";
import Step6CoverLetter from "@/app/(builder)/phases/steps/Step6CoverLetter";
import { useApplicationStore } from "@/store/applicationStore";
import { createInitialState } from "@/store/initialState";

const initialStore = useApplicationStore.getState();
let clientRoot: Root | undefined;
let host: HTMLDivElement | undefined;

beforeEach(() => {
  vi.clearAllMocks();
  useApplicationStore.setState(initialStore, true);
  localStorage.clear();
});

afterEach(async () => {
  await act(() => {
    clientRoot?.unmount();
    return Promise.resolve();
  });
  host?.remove();
  clientRoot = undefined;
  host = undefined;
  vi.restoreAllMocks();
});

async function hydrateStep6() {
  const page = <BuilderHydrationGate><Step6CoverLetter /></BuilderHydrationGate>;
  const container = document.createElement("div");
  host = container;
  const parsed = new DOMParser().parseFromString(renderToString(page), "text/html");
  container.replaceChildren(...Array.from(parsed.body.childNodes, (node) => document.importNode(node, true)));
  expect(container.textContent).toContain("Bewerbung wird geladen");
  expect(container.querySelector("input")).toBeNull();
  document.body.appendChild(container);
  const recoverable = vi.fn();
  await act(() => {
    clientRoot = hydrateRoot(container, page, { onRecoverableError: recoverable });
    return Promise.resolve();
  });
  expect(recoverable).not.toHaveBeenCalled();
  expect(screen.queryByText("Bewerbung wird geladen…")).not.toBeInTheDocument();
}

describe("builder draft hydration", () => {
  it("initializes a directly loaded step6 form with the saved job and cover letter", async () => {
    const saved = createInitialState();
    saved.jobPosting = { companyName: "Gespeicherte Firma", jobTitle: "Gespeicherte Stelle" };
    saved.coverLetter = {
      mode: "manual",
      introduction: "Meine gespeicherte Einleitung bleibt erhalten.",
      mainBody: "Mein gespeicherter Hauptteil mit Erfahrung und Fähigkeiten bleibt vollständig erhalten.",
      closing: "Mein gespeicherter Schluss bleibt erhalten.",
    };
    localStorage.setItem("application-storage", JSON.stringify({ state: saved, version: 2 }));
    await useApplicationStore.persist.rehydrate();
    expect(useApplicationStore.getInitialState().jobPosting).toBeNull();
    expect(useApplicationStore.getState().jobPosting?.companyName).toBe("Gespeicherte Firma");

    await hydrateStep6();
    expect(screen.getByLabelText(/companyName/)).toHaveValue("Gespeicherte Firma");
    expect(screen.getByLabelText(/jobTitle/)).toHaveValue("Gespeicherte Stelle");
    fireEvent.click(screen.getByRole("button", { name: /subStepCoverLetter/ }));
    expect(screen.getByLabelText(/introduction/)).toHaveValue(saved.coverLetter.introduction);
    expect(screen.getByLabelText(/mainBody/)).toHaveValue(saved.coverLetter.mainBody);
    expect(screen.getByLabelText(/closing/)).toHaveValue(saved.coverLetter.closing);
    expect(mocks.complete).not.toHaveBeenCalled();
  });

  it("releases the form even when localStorage prevents store hydration", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new DOMException("Storage blocked", "SecurityError"); });
    await useApplicationStore.persist.rehydrate();
    expect(useApplicationStore.persist.hasHydrated()).toBe(false);
    await hydrateStep6();
    expect(screen.getByLabelText(/companyName/)).toHaveValue("");
    expect(screen.getByLabelText(/jobTitle/)).toHaveValue("");
  });
});
