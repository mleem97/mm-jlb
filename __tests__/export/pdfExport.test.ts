// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { PDFDocument } from "pdf-lib";
import { createMockState } from "@/__tests__/fixtures/applicationState";
import { exportAsPdf } from "@/lib/export/pdfExport";

// Built-in PDF fonts keep rendering tests completely local.
vi.mock("@/lib/export/fonts", () => ({ getPdfFont: () => ({ regular: "Helvetica", bold: "Helvetica-Bold" }) }));

const templates = ["classic", "modern", "creative", "tech", "executive", "academic"] as const;

describe("PDF export", () => {
  it.each(templates)("renders %s with all three document sections and ATS metadata", async (templateId) => {
    const state = createMockState();
    state.layoutConfig.templateId = templateId;
    state.documentSelection.includeCoverPage = true;
    state.coverLetter = { introduction: "Sehr geehrte Damen und Herren,", mainBody: "Ich entwickle zuverlässige Software.", closing: "Ich freue mich auf ein Gespräch.", mode: "manual" };
    const blob = await exportAsPdf(state);
    expect(blob.type).toBe("application/pdf");
    const document = await PDFDocument.load(await blob.arrayBuffer());
    expect(document.getPageCount()).toBe(3);
    expect(document.getAuthor()).toBe("Max Mustermann");
    expect(document.getTitle()).toBe("Bewerbung - Frontend-Entwickler - Max Mustermann");
    expect(document.getKeywords()).toContain("TypeScript");
    for (const page of document.getPages()) {
      expect(page.getWidth()).toBeCloseTo(595.28, 1);
      expect(page.getHeight()).toBeCloseTo(841.89, 1);
    }
  });

  it("exports only the selected document sections", async () => {
    const state = createMockState();
    state.documentSelection = { includeCV: true, includeCoverLetter: false, includeCoverPage: false };
    const blob = await exportAsPdf(state);
    expect((await PDFDocument.load(await blob.arrayBuffer())).getPageCount()).toBe(1);
  });
});
