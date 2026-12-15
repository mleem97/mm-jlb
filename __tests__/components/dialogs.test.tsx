import { act, cleanup, fireEvent, render, renderHook, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { usePhotoCrop } from "@/components/features/photo/usePhotoCrop";
import { savedStatePreview } from "@/components/features/saved-state/useSavedState";

vi.mock("@/lib/utils/cropImage", () => ({ getCroppedImg: vi.fn() }));
import { getCroppedImg } from "@/lib/utils/cropImage";

afterEach(() => { cleanup(); vi.clearAllMocks(); });
function Confirmation({ onSave }: { onSave: (event: React.MouseEvent<HTMLButtonElement>) => void }) {
  return <AlertDialog><AlertDialogTrigger>Delete</AlertDialogTrigger><AlertDialogContent>
    <AlertDialogTitle>Delete application?</AlertDialogTitle><AlertDialogDescription>Local data will be removed.</AlertDialogDescription>
    <AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={onSave}>Confirm</AlertDialogAction>
  </AlertDialogContent></AlertDialog>;
}

describe("accessible confirmations", () => {
  it("focuses the safe action and returns focus to the trigger after cancellation", async () => {
    const onSave = vi.fn(); render(<Confirmation onSave={onSave} />);
    const trigger = screen.getByRole("button", { name: "Delete" }); fireEvent.click(trigger);
    expect(screen.getByRole("alertdialog", { name: "Delete application?" })).toBeVisible();
    await waitFor(() => { expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus(); });
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await waitFor(() => { expect(trigger).toHaveFocus(); });
    expect(onSave).not.toHaveBeenCalled();
  });
  it("keeps a failed asynchronous operation's dialog open when its action prevents closing", () => {
    render(<Confirmation onSave={(event) => { event.preventDefault(); }} />);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(screen.getByRole("alertdialog")).toBeVisible();
    fireEvent.keyDown(screen.getByRole("alertdialog"), { key: "Escape" });
    expect(screen.queryByRole("alertdialog")).toBeNull();
  });
});

describe("photo draft lifecycle", () => {
  it("shows a crop failure and keeps the selected draft available for retry", async () => {
    vi.mocked(getCroppedImg).mockRejectedValueOnce(new Error("canvas failed")).mockResolvedValueOnce("data:image/png;base64,done");
    const onComplete = vi.fn(); const { result } = renderHook(() => usePhotoCrop("image", onComplete));
    act(() => { result.current.onCropComplete({ x: 0, y: 0, width: 10, height: 10 }, { x: 0, y: 0, width: 10, height: 10 }); });
    await act(async () => { await result.current.save(); });
    expect(result.current.failed).toBe(true); expect(result.current.isProcessing).toBe(false); expect(onComplete).not.toHaveBeenCalled();
    await act(async () => { await result.current.save(); });
    expect(result.current.failed).toBe(false); expect(onComplete).toHaveBeenCalledWith("data:image/png;base64,done");
  });
  it("does not apply an obsolete crop after the dialog closes", async () => {
    let complete: ((value: string) => void) | undefined;
    vi.mocked(getCroppedImg).mockImplementation(() => new Promise((resolve) => { complete = resolve; }));
    const onComplete = vi.fn(); const { result, unmount } = renderHook(() => usePhotoCrop("image", onComplete));
    act(() => { result.current.onCropComplete({ x: 0, y: 0, width: 10, height: 10 }, { x: 0, y: 0, width: 10, height: 10 }); });
    let saved: Promise<void> | undefined;
    act(() => { saved = result.current.save(); }); unmount();
    await act(async () => { complete?.("obsolete"); await saved; });
    expect(onComplete).not.toHaveBeenCalled();
  });
});

it("validates saved-state previews and does not display invalid dates", () => {
  expect(savedStatePreview("{invalid", "User", "Unknown")).toBeNull();
  expect(savedStatePreview(JSON.stringify({ state: { personalData: { firstName: "Max" }, lastSaved: "nonsense" } }), "User", "Unknown")).toEqual({ name: "Max", date: "Unknown" });
  expect(savedStatePreview(JSON.stringify({ state: { personalData: { firstName: { malicious: true } } } }), "User", "Unknown")).toBeNull();
});
