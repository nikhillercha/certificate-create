import { readFile } from "node:fs/promises";
import { join } from "node:path";
import puppeteer, { type Browser } from "puppeteer";
import {
  certificateClassNames,
  renderCertificateMarkup,
  type CertificateTemplateData,
} from "@/components/certificate/CertificateTemplate";

const MAX_ACTIVE_RENDERS = 2;
const certificateCssPath = join(
  process.cwd(),
  "components",
  "certificate",
  "CertificateTemplate.module.css",
);

let browserPromise: Promise<Browser> | undefined;
let activeRenders = 0;
const waitingRenders: Array<() => void> = [];

async function getBrowser() {
  browserPromise ??= (async () => {
    const executablePath = await puppeteer.executablePath();

    return puppeteer.launch({
      executablePath,
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
    });
  })();
  return browserPromise;
}

async function readCertificateCss() {
  const source = await readFile(certificateCssPath, "utf8");

  return Object.entries(certificateClassNames).reduce(
    (css, [className, compiledClassName]) => css.replaceAll(`.${className}`, `.${compiledClassName}`),
    source,
  );
}

async function renderPng(data: CertificateTemplateData) {
  const browser = await getBrowser();
  const page = await browser.newPage();

  try {
    const markup = `<article class="${certificateClassNames.certificate}" aria-label="Certificate of completion">${renderCertificateMarkup(data, certificateClassNames)}</article>`;
    const css = await readCertificateCss();

    await page.setViewport({ width: 1640, height: 1160, deviceScaleFactor: 2 });
    await page.setContent(
      `<!doctype html><html><head><style>:root { --font-sans: Georgia, "Times New Roman", serif; --ink-950: #101417; --paper: #ffffff; --blue-deep: #1f73b9; --certificate-ink: #102b41; --certificate-ribbon-light: #54bfe5; --certificate-ribbon-mid: #3baddb; --certificate-ribbon-dark: #3f3f3f; --certificate-shadow: rgb(0 0 0 / 0.08); --seal-border: #e6b44f; --seal-light: #ffd875; --seal-dark: #d99422; --seal-ring: #f7d98e; } body { margin: 0; } ${css}</style></head><body>${markup}</body></html>`,
      { waitUntil: "load" },
    );
    await page.evaluate(() => document.fonts.ready);

    const certificate = await page.$(`.${certificateClassNames.certificate}`);
    if (!certificate) {
      throw new Error("Certificate element was not rendered");
    }

    return Buffer.from(await certificate.screenshot({ type: "png" }));
  } finally {
    await page.close();
  }
}

function processNextRender() {
  activeRenders -= 1;
  waitingRenders.shift()?.();
}

export function queuePngRender(data: CertificateTemplateData) {
  return new Promise<Buffer>((resolve, reject) => {
    const run = () => {
      activeRenders += 1;
      renderPng(data).then(resolve, reject).finally(processNextRender);
    };

    if (activeRenders < MAX_ACTIVE_RENDERS) {
      run();
    } else {
      waitingRenders.push(run);
    }
  });
}