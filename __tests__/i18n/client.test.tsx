import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type LocaleModule = typeof import("@/i18n/client");
let LocaleProvider: LocaleModule["LocaleProvider"];
let useLocale: LocaleModule["useLocale"];
let useTranslations: LocaleModule["useTranslations"];

function deferred() {
  let resolve!: () => void;
  const promise = new Promise<void>((done) => { resolve = done; });
  return { promise, resolve };
}

function Consumer() {
  const { locale, setLocale } = useLocale();
  const t = useTranslations("common");
  return <>
    <output>{locale}:{t("next")}</output>
    <button onClick={() => { setLocale("en"); }}>English</button>
    <button onClick={() => { setLocale("fr"); }}>French</button>
  </>;
}

beforeEach(async () => {
  vi.resetModules();
  vi.doUnmock("@/messages/en.json");
  vi.doUnmock("@/messages/fr.json");
  ({ LocaleProvider, useLocale, useTranslations } = await import("@/i18n/client"));
  window.localStorage.clear();
  window.dispatchEvent(new StorageEvent("storage", { key: null }));
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("locale hydration and subscriptions", () => {
  it("keeps the German fallback after a rejected translation import and permits another locale", async () => {
    vi.doMock("@/messages/en.json", () => { throw new Error("Translation chunk unavailable"); });
    render(<LocaleProvider><Consumer /></LocaleProvider>);
    fireEvent.click(screen.getByRole("button", { name: "English" }));
    await waitFor(() => { expect(screen.getByText("en:Weiter")).toBeInTheDocument(); });
    fireEvent.click(screen.getByRole("button", { name: "French" }));
    await waitFor(() => { expect(screen.getByText("fr:Suivant")).toBeInTheDocument(); });
  });

  it("hydrates German markup safely, restores the stored locale, and ignores a late translation load", async () => {
    const pending = { en: deferred(), fr: deferred() };
    vi.doMock("@/messages/en.json", async () => {
      await pending.en.promise;
      return { default: { common: { next: "Next" } } };
    });
    vi.doMock("@/messages/fr.json", async () => {
      await pending.fr.promise;
      return { default: { common: { next: "Suivant" } } };
    });
    window.localStorage.setItem("jlb:locale", "en");
    const element = <LocaleProvider><Consumer /></LocaleProvider>;
    const markup = renderToString(element);
    expect(markup).toContain("de");
    expect(markup).toContain("Weiter");
    // Parse trusted React server output in a detached, inert document.
    const serverDocument = new DOMParser().parseFromString(markup, "text/html");
    const container = document.createElement("div");
    container.replaceChildren(...Array.from(serverDocument.body.childNodes, (node) => document.importNode(node, true)));
    document.body.appendChild(container);
    const onRecoverableError = vi.fn();
    let root!: ReturnType<typeof hydrateRoot>;
    await act(() => {
      root = hydrateRoot(container, element, { onRecoverableError });
      return Promise.resolve();
    });
    expect(screen.getByText("en:Weiter")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "French" }));
    await act(async () => {
      pending.fr.resolve();
      await pending.fr.promise;
    });
    await waitFor(() => { expect(screen.getByText("fr:Suivant")).toBeInTheDocument(); });
    await act(async () => {
      pending.en.resolve();
      await pending.en.promise;
    });
    expect(screen.getByText("fr:Suivant")).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("fr");
    expect(onRecoverableError).not.toHaveBeenCalled();
    act(() => { root.unmount(); });
    container.remove();
  });

  it("updates independently mounted providers in the same tab", async () => {
    render(<><LocaleProvider><Consumer /></LocaleProvider><LocaleProvider><Consumer /></LocaleProvider></>);
    fireEvent.click(screen.getAllByRole("button", { name: "English" })[0]);
    await waitFor(() => { expect(screen.getAllByText("en:Next")).toHaveLength(2); });
    expect(window.localStorage.getItem("jlb:locale")).toBe("en");
  });

  it("observes another tab's locale changes and clearing preferences", async () => {
    render(<LocaleProvider><Consumer /></LocaleProvider>);
    act(() => {
      window.localStorage.setItem("jlb:locale", "fr");
      window.dispatchEvent(new StorageEvent("storage", { key: "jlb:locale" }));
    });
    await waitFor(() => { expect(screen.getByText("fr:Suivant")).toBeInTheDocument(); });
    act(() => {
      window.localStorage.clear();
      window.dispatchEvent(new StorageEvent("storage", { key: null }));
    });
    expect(screen.getByText("de:Weiter")).toBeInTheDocument();
  });

  it("retains usable language selection if persistence is refused", async () => {
    render(<LocaleProvider><Consumer /></LocaleProvider>);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Storage full", "QuotaExceededError");
    });
    fireEvent.click(screen.getByRole("button", { name: "English" }));
    await waitFor(() => { expect(screen.getByText("en:Next")).toBeInTheDocument(); });
  });
});
