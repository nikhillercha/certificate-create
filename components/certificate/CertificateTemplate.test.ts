import { describe, expect, it } from "vitest";
import { renderCertificateMarkup, type CertificateTemplateClassNames } from "./CertificateTemplate";

const classNames: CertificateTemplateClassNames = {
  certificate: "certificate",
  content: "content",
  title: "title",
  awarded: "awarded",
  recipient: "recipient",
  rule: "rule",
  course: "course",
  signatureRow: "signature-row",
  signature: "signature",
  seal: "seal",
};

describe("renderCertificateMarkup", () => {
  it("uses fallback values for empty certificate fields", () => {
    const markup = renderCertificateMarkup(
      { recipientName: "", courseTitle: "", date: "", instructorName: "" },
      classNames,
    );

    expect(markup).toContain("Recipient Name");
    expect(markup).toContain("Course Title");
    expect(markup).toContain("MM/DD/YYYY");
    expect(markup).toContain("Instructor Name");
  });

  it("escapes user-provided markup before rendering it", () => {
    const markup = renderCertificateMarkup(
      {
        recipientName: "<script>alert(1)</script>",
        courseTitle: "React & Next.js",
        date: "24/08/2026",
        instructorName: "Taylor \"TJ\" Smith",
      },
      classNames,
    );

    expect(markup).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(markup).toContain("React &amp; Next.js");
    expect(markup).toContain("Taylor &quot;TJ&quot; Smith");
    expect(markup).not.toContain("<script>");
  });
});
