import { describe, expect, it, vi } from "vitest";
import { submitForm } from "@/lib/forms/submit";
import { toast } from "sonner";
vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));

describe("async form boundary", () => {
  it("consumes an unexpected resolver rejection and makes the failure visible", async () => {
    const failure = vi.fn().mockRejectedValue(new Error("resolver failed"));
    const event = { preventDefault: vi.fn() } as unknown as React.BaseSyntheticEvent;
    submitForm(failure)(event);
    await vi.waitFor(() => { expect(toast.error).toHaveBeenCalledWith("Das Formular konnte nicht gespeichert werden. Bitte erneut versuchen."); });
    expect(failure).toHaveBeenCalledWith(event);
  });
});
