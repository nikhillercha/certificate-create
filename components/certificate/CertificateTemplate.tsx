import styles from "./CertificateTemplate.module.css";

export type CertificateTemplateData = {
  recipientName: string;
  courseTitle: string;
  date: string;
  instructorName: string;
};

export type CertificateTemplateClassNames = {
  certificate: string;
  content: string;
  title: string;
  awarded: string;
  recipient: string;
  rule: string;
  course: string;
  signatureRow: string;
  signature: string;
  seal: string;
};

export const certificateClassNames: CertificateTemplateClassNames = {
  certificate: styles.certificate,
  content: styles.content,
  title: styles.title,
  awarded: styles.awarded,
  recipient: styles.recipient,
  rule: styles.rule,
  course: styles.course,
  signatureRow: styles.signatureRow,
  signature: styles.signature,
  seal: styles.seal,
};

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

export function renderCertificateMarkup(
  data: CertificateTemplateData,
  classNames: CertificateTemplateClassNames = certificateClassNames,
) {
  const recipientName = data.recipientName.trim() || "Recipient Name";
  const courseTitle = data.courseTitle.trim() || "Course Title";
  const instructorName = data.instructorName.trim() || "Instructor Name";
  const completionDate = data.date.trim() || "MM/DD/YYYY";

  return `<div class="${classNames.content}">
    <h2 class="${classNames.title}"><span>Certificate</span><span>of Completion</span></h2>
    <p class="${classNames.awarded}">is proudly presented to:</p>
    <p class="${classNames.recipient}">${escapeHtml(recipientName)}</p>
    <div class="${classNames.rule}"></div>
    <p class="${classNames.course}">For achievements and completion of the course of <strong>${escapeHtml(courseTitle)}</strong></p>
    <div class="${classNames.signatureRow}">
      <div class="${classNames.signature}"><strong>${escapeHtml(instructorName)}</strong><span>General Instructor</span></div>
      <div class="${classNames.seal}" aria-hidden="true"></div>
      <div class="${classNames.signature}"><strong>${escapeHtml(completionDate)}</strong><span>Date</span></div>
    </div>
  </div>`;
}

export function CertificateTemplate({ data }: { data: CertificateTemplateData }) {
  return (
    <article
      className={styles.certificate}
      aria-label="Certificate of completion"
      dangerouslySetInnerHTML={{ __html: renderCertificateMarkup(data, certificateClassNames) }}
    />
  );
}