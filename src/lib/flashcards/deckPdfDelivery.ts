import { buildDeckPdf, type DeckExportMeta, type ExportCard } from './pdfExport';

// ─── Getting the built PDF to the user ───────────────────────────────────────
//
// Object URL + a synthetic anchor click. Every current browser, desktop and
// mobile, honours the `download` attribute and either saves the file or opens
// its own PDF viewer.

export type DeckPdfOutcome = 'downloaded';

/** `Meine Karten (A1).pdf` → `meine-karten-a1.pdf` */
export function toPdfFilename(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[äÄ]/g, 'ae')
    .replace(/[öÖ]/g, 'oe')
    .replace(/[üÜ]/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return `${slug || 'deutschflow-deck'}.pdf`;
}

export async function exportDeckPdf(
  meta: DeckExportMeta,
  cards: ExportCard[],
): Promise<DeckPdfOutcome> {
  const blob = await buildDeckPdf(meta, cards);
  downloadBlob(blob, toPdfFilename(meta.title));
  return 'downloaded';
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // Revoke on the next tick — revoking synchronously can abort the download
  // in some browsers before it has read the blob.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
