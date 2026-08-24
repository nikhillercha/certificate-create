import { CertificateTemplate } from "@/components/certificate/CertificateTemplate";

const certificateData = {
  recipientName: "Maya Rodriguez",
  courseTitle: "Advanced React & Next.js",
  date: "24/08/2026",
  instructorName: "Brad Traversy",
};

export default function Home() {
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
          <aside className="h-fit rounded-md border border-line-dark bg-ink-800/70 shadow-2xl">
            <div className="border-b border-line-dark p-5">
              <h2 className="text-sm font-semibold tracking-wide">Certificate details</h2>
              <p className="mt-1 text-xs text-ink-500">Your certificate preview starts here.</p>
            </div>
            <dl className="space-y-5 p-5">
              <div><dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Recipient name</dt><dd className="mt-2 text-sm">{certificateData.recipientName}</dd></div>
              <div><dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Course or achievement</dt><dd className="mt-2 text-sm">{certificateData.courseTitle}</dd></div>
              <div><dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Completion date</dt><dd className="mt-2 text-sm">{certificateData.date}</dd></div>
              <div><dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Instructor / signatory</dt><dd className="mt-2 text-sm">{certificateData.instructorName}</dd></div>
            </dl>
          </aside>

          <section className="overflow-hidden rounded-md border border-line-dark bg-ink-800/70 shadow-2xl">
            <div className="flex items-center justify-between border-b border-line-dark p-5">
              <div><h2 className="text-sm font-semibold tracking-wide">Live preview</h2><p className="mt-1 text-xs text-ink-500">Certificate / landscape</p></div>
              <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Ready</span>
            </div>
            <div className="grid min-h-[440px] place-items-center bg-ink-900/60 p-4 sm:p-8">
              <CertificateTemplate data={certificateData} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
