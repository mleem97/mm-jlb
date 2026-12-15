import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/i18n/client", () => ({ useTranslations: () => (key: string) => key }));

import { PrivacyNotice } from "@/components/features/PrivacyNotice";

beforeEach(() => { window.localStorage.clear(); });

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("privacy notice hydration and acceptance", () => {
  it("hydrates a first visit without a mismatch, then shows the notice and remembers acceptance", async () => {
    const element = <main><PrivacyNotice /></main>;
    // Parse trusted React server output in a detached, inert document.
    const serverDocument = new DOMParser().parseFromString(renderToString(element), "text/html");
    const container = document.createElement("div");
    container.replaceChildren(...Array.from(serverDocument.body.childNodes, (node) => document.importNode(node, true)));
    expect(container.querySelector('[role="dialog"]')).toBeNull();
    document.body.appendChild(container);
    const onRecoverableError = vi.fn();
    let root!: ReturnType<typeof hydrateRoot>;
    await act(() => {
      root = hydrateRoot(container, element, { onRecoverableError });
      return Promise.resolve();
    });
    expect(screen.getByRole("dialog", { name: "title" })).toBeInTheDocument();
    expect(onRecoverableError).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "accept" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(window.localStorage.getItem("jlb-privacy-accepted")).toBe("true");
    act(() => { root.unmount(); });
    container.remove();
    render(<PrivacyNotice />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("keeps the notice hidden for a returning visitor", () => {
    window.localStorage.setItem("jlb-privacy-accepted", "true");
    render(<PrivacyNotice />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("can show and dismiss the notice when browser storage is blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("Storage blocked"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("Storage blocked"); });
    render(<PrivacyNotice />);
    expect(screen.getByRole("dialog", { name: "title" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "accept" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("observes acceptance in another tab", () => {
    render(<PrivacyNotice />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    act(() => {
      window.localStorage.setItem("jlb-privacy-accepted", "true");
      window.dispatchEvent(new StorageEvent("storage", { key: "jlb-privacy-accepted" }));
    });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
