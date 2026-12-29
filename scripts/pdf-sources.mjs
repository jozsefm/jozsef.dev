// What the PDFs of the example case studies are made from. `npm run pdf` notes
// a fingerprint of these files, and check-build.mjs compares it, so a corrected
// text can't go live beside a PDF that still has the mistake.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('..', import.meta.url));
// The addresses are also in src/i18n, as cases.pdf.file.
export const pdfs = { en: 'case-studies/three-ai-case-studies.pdf', hu: 'hu/case-studies/harom-ai-esettanulmany.pdf' };

const files = (folder) =>
  readdirSync(join(root, folder))
    .sort()
    .map((name) => `${folder}/${name}`);

export function fingerprint() {
  return Object.fromEntries(
    Object.keys(pdfs).map((locale) => {
      const hash = createHash('sha256');
      for (const file of files(`src/content/cases/${locale}`)) hash.update(file).update(readFileSync(join(root, file)));
      return [locale, hash.digest('hex')];
    }),
  );
}
