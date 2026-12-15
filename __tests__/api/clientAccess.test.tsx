import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/i18n/client", () => ({ useTranslations: () => (key: string) => key }));

let access: typeof import("@/lib/security/clientAccess");
let ServerAccessControl: typeof import("@/components/features/ServerAccessControl")["ServerAccessControl"];
const fetchMock = vi.fn<typeof fetch>();

function Consumer() { return <output>{access.useServerAccess()}</output>; }

beforeEach(async () => {
  vi.resetModules();
  fetchMock.mockReset().mockResolvedValue(Response.json({ configured: true, authorized: false }));
  vi.stubGlobal("fetch", fetchMock);
  window.localStorage.clear();
  access = await import("@/lib/security/clientAccess");
  ({ ServerAccessControl } = await import("@/components/features/ServerAccessControl"));
});

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("shared server access session UI", () => {
  it("deduplicates the status request for independently mounted consumers", async () => {
    render(<><Consumer /><Consumer /></>);
    await waitFor(() => { expect(screen.getAllByText("locked")).toHaveLength(2); });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("aborts an obsolete status request and ignores its late response after unlock", async () => {
    const pending = Promise.withResolvers<Response>();
    fetchMock.mockReturnValueOnce(pending.promise).mockResolvedValueOnce(Response.json({ configured: true, authorized: true }));
    render(<Consumer />);
    const signal = fetchMock.mock.calls[0]?.[1]?.signal;
    await act(async () => { await access.unlockServerAccess("test-only-access-key"); });
    expect(screen.getByText("authorized")).toBeInTheDocument();
    expect(signal?.aborted).toBe(true);
    await act(async () => {
      pending.resolve(Response.json({ configured: true, authorized: false }));
      await pending.promise;
    });
    expect(screen.getByText("authorized")).toBeInTheDocument();
  });

  it("aborts the last subscriber's pending request and can refresh after remount", async () => {
    const pending = Promise.withResolvers<Response>();
    fetchMock.mockReturnValueOnce(pending.promise);
    const view = render(<Consumer />);
    const signal = fetchMock.mock.calls[0]?.[1]?.signal;
    view.unmount();
    expect(signal?.aborted).toBe(true);
    pending.resolve(Response.json({ configured: true, authorized: true }));
    render(<Consumer />);
    await waitFor(() => { expect(screen.getByText("locked")).toBeInTheDocument(); });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("unlocks and locks through the server without persisting the instance key", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ configured: true, authorized: false }))
      .mockResolvedValueOnce(Response.json({ configured: true, authorized: true }))
      .mockResolvedValueOnce(Response.json({ authorized: false }));
    render(<ServerAccessControl />);
    const input = await screen.findByLabelText("keyLabel");
    fireEvent.change(input, { target: { value: "test-only-instance-access-key" } });
    fireEvent.click(screen.getByRole("button", { name: "unlock" }));
    await screen.findByText("unlocked");
    expect(fetchMock.mock.calls[1]).toEqual(["/api/server-access", expect.objectContaining({ method: "POST", body: JSON.stringify({ key: "test-only-instance-access-key" }) })]);
    expect(window.localStorage.length).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "lock" }));
    await screen.findByLabelText("keyLabel");
    expect(fetchMock.mock.calls[2]).toEqual(["/api/server-access", { method: "DELETE" }]);
  });

  it("shows server rejection and clears the submitted key", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ configured: true, authorized: false }))
      .mockResolvedValueOnce(Response.json({ error: "Ungültiger Schlüssel" }, { status: 401 }));
    render(<ServerAccessControl />);
    const input = await screen.findByLabelText("keyLabel");
    fireEvent.change(input, { target: { value: "incorrect-test-key" } });
    fireEvent.click(screen.getByRole("button", { name: "unlock" }));
    await screen.findByText("Ungültiger Schlüssel");
    expect(input).toHaveValue("");
    expect(window.localStorage.length).toBe(0);
  });

  it("explains disabled server features when the deployment is not configured", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ configured: false, authorized: false }));
    render(<ServerAccessControl />);
    await screen.findByText("unavailable");
    expect(screen.queryByLabelText("keyLabel")).not.toBeInTheDocument();
  });
});
