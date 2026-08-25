"use client";

import { useState } from "react";
import { CertificateTemplate } from "@/components/certificate/CertificateTemplate";

type CertificateFormValues = {
  recipientName: string;
  courseTitle: string;
  date: string;
  instructorName: string;
};

const initialValues: CertificateFormValues = {
  recipientName: "Maya Rodriguez",
  courseTitle: "Advanced React & Next.js",
  date: "24/08/2026",
  instructorName: "Brad Traversy",
};

export default function Home() {
  const [formValues, setFormValues] = useState<CertificateFormValues>(initialValues);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const fieldClassName =
    "mt-2 w-full rounded-md border border-line bg-ink-900/60 px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-blue focus:ring-2 focus:ring-blue/25";

  const updateField = (field: keyof CertificateFormValues, value: string) => {
    setFormValues((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const exportPng = async () => {
    setIsExporting(true);
    setExportError(null);

    try {
      const response = await fetch("/api/export/png", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formValues),
      });

      if (!response.ok) {
        throw new Error("The certificate could not be exported.");
      }

      const blob = await response.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "certificate.png";
      link.click();
      URL.revokeObjectURL(downloadUrl);
    } catch {
      setExportError("Export failed. Check your connection and try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-line-dark px-6 py-5 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center border border-blue font-serif text-lg text-blue">
              C
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em]">Certificreate</p>
              <p className="text-[11px] text-ink-500">Certificate studio</p>
            </div>
          </div>
          <p className="text-xs uppercase tracking-[0.12em] text-ink-500">New certificate</p>
        </div>
      </header>

      <main className="mx-auto w-[calc(100%-3rem)] max-w-[1440px] py-12 lg:py-16">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue">Certificate studio</p>
        <h1 className="font-serif text-4xl font-normal tracking-wide sm:text-5xl">Make the moment official.</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-500">
          A polished certificate for every finish line. Fill in the details, then export a print-ready keepsake.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(280px,0.7fr)_minmax(0,1.5fr)]">
          <aside className="h-fit overflow-hidden rounded-xl border border-line-dark bg-ink-800/70 shadow-2xl">
            <div className="border-b border-line-dark bg-ink-900/40 p-5">
              <h2 className="text-sm font-semibold tracking-wide">Certificate details</h2>
              <p className="mt-1 text-xs text-ink-500">Your certificate preview starts here.</p>
            </div>

            <form className="space-y-5 p-5">
              <div>
                <label htmlFor="recipientName" className="text-[11px] font-bold uppercase tracking-widest text-ink-500">
                  Recipient name
                </label>
                <input
                  id="recipientName"
                  value={formValues.recipientName}
                  onChange={(event) => updateField("recipientName", event.target.value)}
                  className={fieldClassName}
                />
              </div>

              <div>
                <label htmlFor="courseTitle" className="text-[11px] font-bold uppercase tracking-widest text-ink-500">
                  Course or achievement
                </label>
                <input
                  id="courseTitle"
                  value={formValues.courseTitle}
                  onChange={(event) => updateField("courseTitle", event.target.value)}
                  className={fieldClassName}
                />
              </div>

              <div>
                <label htmlFor="date" className="text-[11px] font-bold uppercase tracking-widest text-ink-500">
                  Completion date
                </label>
                <input
                  id="date"
                  value={formValues.date}
                  onChange={(event) => updateField("date", event.target.value)}
                  className={fieldClassName}
                />
              </div>

              <div>
                <label htmlFor="instructorName" className="text-[11px] font-bold uppercase tracking-widest text-ink-500">
                  Instructor / signatory
                </label>
                <input
                  id="instructorName"
                  value={formValues.instructorName}
                  onChange={(event) => updateField("instructorName", event.target.value)}
                  className={fieldClassName}
                />
              </div>
            </form>
          </aside>

          <section className="overflow-hidden rounded-xl border border-line-dark bg-ink-800/70 shadow-2xl">
            <div className="flex items-center justify-between border-b border-line-dark bg-ink-900/40 p-5">
              <div>
                <h2 className="text-sm font-semibold tracking-wide">Live preview</h2>
                <p className="mt-1 text-xs text-ink-500">Certificate / landscape</p>
              </div>
              <button
                type="button"
                onClick={exportPng}
                disabled={isExporting}
                className="border border-blue px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-blue transition hover:bg-blue hover:text-ink-950 disabled:cursor-wait disabled:opacity-50"
              >
                {isExporting ? "Exporting..." : "Export PNG"}
              </button>
            </div>
            <div className="grid min-h-[440px] place-items-center bg-ink-900/60 p-4 sm:p-8">
              <CertificateTemplate data={formValues} />
            </div>
            {exportError ? (
              <p className="border-t border-line-dark px-5 py-3 text-xs text-red" role="alert">
                {exportError}
              </p>
            ) : null}
          </section>
        </div>
      </main>
    </div>
  );
}
