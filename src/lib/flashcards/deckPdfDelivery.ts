import { Capacitor } from '@capacitor/core';

import { buildDeckPdf, type DeckExportMeta, type ExportCard } from './pdfExport';

// ─── Getting the built PDF to the user ───────────────────────────────────────
//
// Web: object URL + anchor download.
// Native: the WebView can't download, so write into the app's cache dir and
// hand the file to the OS share sheet ("Save to Drive", "Print", "Open in…").
// The Capacitor plugins are dynamically imported so web builds never pull them.

export type DeckPdfOutcome = 'downloaded' | 'shared' | 'cancelled';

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
  const filename = toPdfFilename(meta.title);

  if (!Capacitor.isNativePlatform()) {
    downloadBlob(blob, filename);
    return 'downloaded';
  }

  const [{ Filesystem, Directory }, { Share }] = await Promise.all([
    import('@capacitor/filesystem'),
    import('@capacitor/share'),
  ]);

  const base64 = await blobToBase64(blob);
  const written = await Filesystem.writeFile({
    path: filename,
    data: base64,
    directory: Directory.Cache,
  });

  try {
    await Share.share({
      title: meta.title,
      files: [written.uri],
    });
    return 'shared';
  } catch (error) {
    // The share sheet throws on user dismissal — that isn't a failure worth
    // surfacing as an error toast.
    if (isShareDismissal(error)) return 'cancelled';
    throw error;
  }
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

function isShareDismissal(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return /cancel|dismiss|abort/i.test(message);
}

/** Filesystem.writeFile wants raw base64, without the data-URL prefix. */
function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read PDF blob'));
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.slice(result.indexOf(',') + 1));
    };
    reader.readAsDataURL(blob);
  });
}
