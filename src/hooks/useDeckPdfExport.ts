import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { exportDeckPdf } from '../lib/flashcards/deckPdfDelivery';
import type { ExportCard, ExportLabels } from '../lib/flashcards/pdfExport';

export interface DeckPdfRequest {
  title: string;
  subtitle?: string;
  facts?: string[];
  cards: ExportCard[];
}

export interface UseDeckPdfExportResult {
  exporting: boolean;
  error: string | null;
  clearError: () => void;
  exportPdf: (request: DeckPdfRequest) => Promise<void>;
}

/**
 * Shared by every "download deck as PDF" button. Owns the busy flag, the error
 * string, and translation of the PDF's own labels into the user's UI language.
 */
export function useDeckPdfExport(): UseDeckPdfExportResult {
  const { t } = useTranslation();
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const exportPdf = useCallback(
    async ({ title, subtitle, facts, cards }: DeckPdfRequest) => {
      if (cards.length === 0) {
        setError(t('srs.pdf.emptyDeck'));
        return;
      }

      setExporting(true);
      setError(null);

      const labels: ExportLabels = {
        cards: t('srs.pdf.labels.cards'),
        cardOne: t('srs.pdf.labels.cardOne'),
        generated: t('srs.pdf.labels.generated'),
        contents: t('srs.pdf.labels.contents'),
        byLevel: t('srs.pdf.labels.byLevel'),
        byType: t('srs.pdf.labels.byType'),
        byArticle: t('srs.pdf.labels.byArticle'),
        plural: t('srs.pdf.labels.plural'),
        pronunciation: t('srs.pdf.labels.pronunciation'),
        conjugation: t('srs.pdf.labels.conjugation'),
        present: t('srs.pdf.labels.present'),
        preterite: t('srs.pdf.labels.preterite'),
        perfect: t('srs.pdf.labels.perfect'),
        examples: t('srs.pdf.labels.examples'),
        tags: t('srs.pdf.labels.tags'),
        notes: t('srs.pdf.labels.notes'),
        progress: t('srs.pdf.labels.progress'),
        due: t('srs.pdf.labels.due'),
        reviews: t('srs.pdf.labels.reviews'),
        lapses: t('srs.pdf.labels.lapses'),
        index: t('srs.pdf.labels.index'),
        page: t('srs.pdf.labels.page'),
        starred: t('srs.pdf.labels.starred'),
        noArticle: t('srs.pdf.labels.noArticle'),
        noLevel: t('srs.pdf.labels.noLevel'),
      };

      try {
        await exportDeckPdf({ title, subtitle, facts, labels }, cards);
      } catch (err) {
        console.error('[deck-pdf] export failed', err);
        setError(t('srs.pdf.failed'));
      } finally {
        setExporting(false);
      }
    },
    [t],
  );

  const clearError = useCallback(() => setError(null), []);

  return { exporting, error, clearError, exportPdf };
}
