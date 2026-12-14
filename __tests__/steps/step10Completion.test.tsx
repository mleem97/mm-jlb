import React, { type ReactNode, type CSSProperties } from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const motionPreference = vi.hoisted(() => ({ reduced: false }));
vi.mock("@/i18n/client", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("sonner", () => ({ toast: { success: vi.fn() } }));
vi.mock("motion/react", () => ({
  useReducedMotion: () => motionPreference.reduced,
  m: {
    div: ({ children, className, style }: { children?: ReactNode; className?: string; style?: CSSProperties }) => <div className={className} style={style}>{children}</div>,
    h1: ({ children }: { children: ReactNode }) => <h1>{children}</h1>,
    p: ({ children }: { children: ReactNode }) => <p>{children}</p>,
  },
}));

import { FeedbackStars } from "@/app/(builder)/phases/steps/complete/FeedbackStars";
import { SuccessCelebration } from "@/app/(builder)/phases/steps/complete/SuccessCelebration";
import { CONFETTI } from "@/app/(builder)/phases/steps/complete/confetti";
import { writeFeedback } from "@/app/(builder)/phases/steps/complete/feedbackStorage";

beforeEach(() => {
  window.localStorage.clear();
  window.dispatchEvent(new StorageEvent("storage", { key: null }));
  motionPreference.reduced = false;
});
afterEach(cleanup);

describe("completion hydration and motion", () => {
  it("hydrates persisted ratings without changing the server's initial markup", async () => {
    localStorage.setItem("jlb-builder-feedback", "4");
    const host = document.createElement("div");
    const serverDocument = new DOMParser().parseFromString(renderToString(<FeedbackStars />), "text/html");
    host.replaceChildren(...Array.from(serverDocument.body.childNodes, (node) => document.importNode(node, true)));
    document.body.appendChild(host);
    expect(host.querySelectorAll("button")).toHaveLength(5);
    const recoverable = vi.fn();
    const root = hydrateRoot(host, <FeedbackStars />, { onRecoverableError: recoverable });
    await act(async () => { await Promise.resolve(); });
    expect(screen.getByText("feedbackThanksShort")).toBeInTheDocument();
    expect(recoverable).not.toHaveBeenCalled();
    await act(() => {
      root.unmount();
      return Promise.resolve();
    });
    host.remove();
  });

  it("uses stable decorative particles and honors reduced motion", () => {
    expect(CONFETTI).toHaveLength(28);
    expect(new Set(CONFETTI.map((piece) => piece.id)).size).toBe(28);
    expect(CONFETTI.every((piece) => Number.isFinite(piece.x) && Number.isFinite(piece.y))).toBe(true);
    const view = render(<SuccessCelebration />);
    expect(view.container.querySelectorAll(".absolute")).toHaveLength(28);
    motionPreference.reduced = true;
    view.rerender(<SuccessCelebration />);
    expect(view.container.querySelectorAll(".absolute")).toHaveLength(0);
    expect(screen.getByRole("heading", { name: "successHeading" })).toBeInTheDocument();
  });

  it("keeps rating functional when browser storage is blocked", () => {
    const setItem = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new DOMException("Blocked", "SecurityError"); });
    render(<FeedbackStars />);
    act(() => { writeFeedback(5); });
    expect(screen.getByText("feedbackThanksShort")).toBeInTheDocument();
    setItem.mockRestore();
  });
});
