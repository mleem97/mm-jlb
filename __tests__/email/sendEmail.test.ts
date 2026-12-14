// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MAX_EMAIL_ATTACHMENT_BYTES } from "@/lib/email/limits";

const mocks = vi.hoisted(() => ({
  createTransport: vi.fn(),
  verify: vi.fn(),
  sendMail: vi.fn(),
  close: vi.fn(),
  requestHeaders: vi.fn(),
}));

vi.mock("next/headers", () => ({ headers: mocks.requestHeaders }));

vi.mock("nodemailer", () => ({ default: { createTransport: mocks.createTransport } }));

import { sendApplicationEmail, testSmtpConnection, type SmtpConfig } from "@/app/actions/sendEmail";

import { createAccessSession, accessCookieName } from "@/lib/security/accessSession";

const origin = "https://jlb.example.test";
const accessKey = "test-access-key-".repeat(4);

const smtp: SmtpConfig = { host: "smtp.internal", port: 587, user: "sender@example.com", pass: "private-password", secure: false };
const email = { to: "recipient@example.com", subject: "Bewerbung", body: "Guten Tag!" };
const attachment = { filename: "Bewerbung.pdf", content: Buffer.from("test-pdf-bytes").toString("base64"), contentType: "application/pdf" };

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("JLB_SERVER_ACCESS_KEY", accessKey);
  vi.stubEnv("JLB_PUBLIC_ORIGIN", origin);
  mocks.requestHeaders.mockResolvedValue(new Headers({ Origin: origin, Cookie: accessCookieName(origin) + "=" + createAccessSession(origin, accessKey) }));
  mocks.createTransport.mockReturnValue({ verify: mocks.verify, sendMail: mocks.sendMail, close: mocks.close });
  mocks.verify.mockResolvedValue(true);
  mocks.sendMail.mockResolvedValue({ messageId: "<mock-message@example.com>" });
});

afterEach(() => vi.unstubAllEnvs());

describe("SMTP actions", () => {
  it("requires an authorized same-origin session before opening an SMTP connection", async () => {
    mocks.requestHeaders.mockResolvedValue(new Headers({ Origin: origin }));
    expect((await testSmtpConnection(smtp)).success).toBe(false);
    expect((await sendApplicationEmail(smtp, email, [attachment])).success).toBe(false);
    expect(mocks.createTransport).not.toHaveBeenCalled();
  });

  it("rejects a cross-origin action even when a session cookie is present", async () => {
    mocks.requestHeaders.mockResolvedValue(new Headers({ Origin: "https://other.example.test", Cookie: accessCookieName(origin) + "=" + createAccessSession(origin, accessKey) }));
    expect((await testSmtpConnection(smtp)).success).toBe(false);
    expect(mocks.createTransport).not.toHaveBeenCalled();
  });

  it.each([0, -1, 65536, 1.5, Number.NaN])("rejects invalid port %s without creating a connection", async (port) => {
    expect((await testSmtpConnection({ ...smtp, port })).success).toBe(false);
    expect(mocks.createTransport).not.toHaveBeenCalled();
  });

  it.each(["localhost", "smtp.internal", "127.0.0.1", "[fd00::1]"])("preserves local/custom SMTP host %s", async (host) => {
    expect(await testSmtpConnection({ ...smtp, host, port: 25 })).toEqual({ success: true });
    expect(mocks.verify).toHaveBeenCalledOnce();
    expect(mocks.close).toHaveBeenCalledOnce();
  });

  it("rejects URLs in the host field", async () => {
    expect((await testSmtpConnection({ ...smtp, host: "http://smtp.internal/path" })).success).toBe(false);
    expect(mocks.createTransport).not.toHaveBeenCalled();
  });

  it("sends a bounded attachment larger than the previous 1 MiB action limit without a duplicate SMTP verification", async () => {
    const bytes = Buffer.alloc(2 * 1024 * 1024, 97);
    const result = await sendApplicationEmail(smtp, email, [{ ...attachment, content: bytes.toString("base64") }]);
    expect(result).toEqual({ success: true, messageId: "<mock-message@example.com>" });
    expect(mocks.verify).not.toHaveBeenCalled();
    expect(mocks.sendMail).toHaveBeenCalledOnce();
    expect(mocks.sendMail.mock.calls[0][0].attachments[0].content).toEqual(bytes);
    expect(mocks.createTransport).toHaveBeenCalledWith(expect.objectContaining({ disableFileAccess: true, disableUrlAccess: true }));
    expect(mocks.close).toHaveBeenCalledOnce();
  });

  it("accepts exactly 10 MiB of raw attachment bytes", async () => {
    const content = Buffer.alloc(MAX_EMAIL_ATTACHMENT_BYTES, 97).toString("base64");
    expect((await sendApplicationEmail(smtp, email, [{ ...attachment, content }])).success).toBe(true);
    expect(mocks.sendMail.mock.calls[0][0].attachments[0].content.byteLength).toBe(MAX_EMAIL_ATTACHMENT_BYTES);
  });

  it("rejects one byte over the raw budget even when Base64 has the same encoded length", async () => {
    const content = Buffer.alloc(MAX_EMAIL_ATTACHMENT_BYTES + 1, 97).toString("base64");
    const result = await sendApplicationEmail(smtp, email, [{ ...attachment, content }]);
    expect(result.success).toBe(false);
    expect(result.error).toContain("10 MiB");
    expect(mocks.createTransport).not.toHaveBeenCalled();
  });

  it("enforces the combined budget across attachments", async () => {
    const part = { ...attachment, content: Buffer.alloc(6 * 1024 * 1024, 97).toString("base64") };
    const result = await sendApplicationEmail(smtp, email, [part, part]);
    expect(result.success).toBe(false);
    expect(result.error).toContain("10 MiB");
    expect(mocks.createTransport).not.toHaveBeenCalled();
  });

  it.each(["!!!!", "YQ=", "YQ==\n", "AR==", "data:application/pdf;base64,YQ=="])("rejects malformed or noncanonical Base64: %s", async (content) => {
    expect((await sendApplicationEmail(smtp, email, [{ ...attachment, content }])).success).toBe(false);
    expect(mocks.createTransport).not.toHaveBeenCalled();
  });

  it("rejects excessive attachment counts and unsafe filenames", async () => {
    expect((await sendApplicationEmail(smtp, email, Array.from({ length: 11 }, () => attachment))).success).toBe(false);
    expect((await sendApplicationEmail(smtp, email, [{ ...attachment, filename: "../private.pdf" }])).success).toBe(false);
    expect(mocks.createTransport).not.toHaveBeenCalled();
  });

  it("rejects recipient/header injection and unbounded text", async () => {
    expect((await sendApplicationEmail(smtp, { ...email, to: "recipient@example.com\r\nBcc: other@example.com" }, [])).success).toBe(false);
    expect((await sendApplicationEmail(smtp, { ...email, subject: "Subject\r\nBcc: other@example.com" }, [])).success).toBe(false);
    expect((await sendApplicationEmail(smtp, { ...email, body: "x".repeat(50_001) }, [])).success).toBe(false);
    expect(mocks.createTransport).not.toHaveBeenCalled();
  });

  it("sanitizes SMTP errors and closes the transport on failure", async () => {
    mocks.sendMail.mockRejectedValue(Object.assign(new Error("Rejected private-password"), { code: "EAUTH" }));
    const result = await sendApplicationEmail(smtp, email, [attachment]);
    expect(result.success).toBe(false);
    expect(result.error).toContain("SMTP-Anmeldung");
    expect(result.error).not.toContain("private-password");
    expect(mocks.close).toHaveBeenCalledOnce();
  });
});
