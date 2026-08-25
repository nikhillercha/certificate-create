import styles from "./CertificateTemplate.module.css";

export type CertificateTemplateData = {
  recipientName: string;
  courseTitle: string;
  date: string;
  instructorName: string;
};

type CertificateTemplateProps = {
  data: CertificateTemplateData;
};

export function CertificateTemplate({ data }: CertificateTemplateProps) {
  const recipientName = data.recipientName.trim() || "Recipient Name";
  const courseTitle = data.courseTitle.trim() || "Course Title";
  const instructorName = data.instructorName.trim() || "Instructor Name";
  const completionDate = data.date.trim() || "MM/DD/YYYY";

  return (
    <article className={styles.certificate} aria-label="Certificate of completion">
      <div className={styles.content}>
        <h2 className={styles.title}>
          <span>Certificate</span>
          <span>of Completion</span>
        </h2>
        <p className={styles.awarded}>is proudly presented to:</p>
        <p className={styles.recipient}>{recipientName}</p>
        <div className={styles.rule} />
        <p className={styles.course}>
          For achievements and completion of the course of{" "}
          <strong>{courseTitle}</strong>
        </p>
        <div className={styles.signatureRow}>
          <div className={styles.signature}>
            <strong>{instructorName}</strong>
            <span>General Instructor</span>
          </div>
          <div className={styles.seal} aria-hidden="true" />
          <div className={styles.signature}>
            <strong>{completionDate}</strong>
            <span>Date</span>
          </div>
        </div>
      </div>
    </article>
  );
}