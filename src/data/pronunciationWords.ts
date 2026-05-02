import type { CEFRLevel } from '../types';

export type PronunciationDifficulty = 'normal' | 'hard';

export interface PronunciationItem {
  word: string;
  pronunciation: string;
  translation: string;
}

// Normal = common words at that level with manageable phonemes
// Hard  = phonetically tricky: ch/sch clusters, umlauts, pf, sp/st, long compounds

const DATA: Record<CEFRLevel, Record<PronunciationDifficulty, PronunciationItem[]>> = {
  A1: {
    normal: [
      { word: 'Guten Morgen', pronunciation: 'GOO-ten MOR-gen', translation: 'Good morning' },
      { word: 'Entschuldigung', pronunciation: 'ent-SHOOL-di-goong', translation: 'Excuse me' },
      { word: 'Schön', pronunciation: 'shörn', translation: 'Beautiful' },
      { word: 'Straße', pronunciation: 'SHTRA-seh', translation: 'Street' },
      { word: 'Frühstück', pronunciation: 'FROO-shtük', translation: 'Breakfast' },
      { word: 'Geschwister', pronunciation: 'geh-SHVIS-ter', translation: 'Siblings' },
      { word: 'Tschüss', pronunciation: 'chüss', translation: 'Bye' },
    ],
    hard: [
      { word: 'Eichhörnchen', pronunciation: 'EYKH-hörn-khen', translation: 'Squirrel' },
      { word: 'Streichholz', pronunciation: 'SHTRYKH-holts', translation: 'Match (fire)' },
      { word: 'Zwetschge', pronunciation: 'ZVETCH-geh', translation: 'Plum' },
      { word: 'Pfirsich', pronunciation: 'PFEER-zikh', translation: 'Peach' },
      { word: 'Gleichgewicht', pronunciation: 'GLYKH-geh-vikht', translation: 'Balance' },
      { word: 'Staubsauger', pronunciation: 'SHTOWP-zow-ger', translation: 'Vacuum cleaner' },
      { word: 'Schmetterling', pronunciation: 'SHMET-ter-ling', translation: 'Butterfly' },
    ],
  },
  A2: {
    normal: [
      { word: 'Bahnhof', pronunciation: 'BAHN-hof', translation: 'Train station' },
      { word: 'natürlich', pronunciation: 'na-TÜR-likh', translation: 'Of course' },
      { word: 'Apotheke', pronunciation: 'a-po-TAY-keh', translation: 'Pharmacy' },
      { word: 'Gesundheit', pronunciation: 'geh-ZOONT-hyt', translation: 'Health / Bless you' },
      { word: 'fleißig', pronunciation: 'FLY-sikh', translation: 'Diligent' },
      { word: 'gemütlich', pronunciation: 'geh-MÜT-likh', translation: 'Cozy' },
      { word: 'Geburtstag', pronunciation: 'geh-BOORTZ-tahk', translation: 'Birthday' },
    ],
    hard: [
      { word: 'Geschwindigkeit', pronunciation: 'geh-SHVIN-dikh-kyt', translation: 'Speed' },
      { word: 'Glühbirne', pronunciation: 'GLÜH-beer-neh', translation: 'Light bulb' },
      { word: 'Schachbrett', pronunciation: 'SHAKH-bret', translation: 'Chessboard' },
      { word: 'Pflichtverletzung', pronunciation: 'PFLISHT-fer-let-soong', translation: 'Breach of duty' },
      { word: 'Überzeugung', pronunciation: 'Ü-ber-tsoy-goong', translation: 'Conviction' },
      { word: 'Hähnchenschenkel', pronunciation: 'HEYN-khen-sheng-kel', translation: 'Chicken drumstick' },
      { word: 'Rücksichtslosigkeit', pronunciation: 'RÜK-zikhts-loh-zikh-kyt', translation: 'Recklessness' },
    ],
  },
  B1: {
    normal: [
      { word: 'Verantwortung', pronunciation: 'fer-ANT-vor-toong', translation: 'Responsibility' },
      { word: 'Entwicklung', pronunciation: 'ent-VIK-loong', translation: 'Development' },
      { word: 'Möglichkeit', pronunciation: 'MÖG-likh-kyt', translation: 'Possibility' },
      { word: 'verständlich', pronunciation: 'fer-SHTENDT-likh', translation: 'Understandable' },
      { word: 'Gelegenheit', pronunciation: 'geh-LAY-gen-hyt', translation: 'Opportunity' },
      { word: 'Jahrestag', pronunciation: 'YAH-res-tahk', translation: 'Anniversary' },
      { word: 'Unterschied', pronunciation: 'OON-ter-sheet', translation: 'Difference' },
    ],
    hard: [
      { word: 'Schwarzwälder', pronunciation: 'SHVARTS-vel-der', translation: 'Black Forest' },
      { word: 'Sauerstoff', pronunciation: 'ZOW-er-shtof', translation: 'Oxygen' },
      { word: 'Pflichtverletzung', pronunciation: 'PFLISHT-fer-let-soong', translation: 'Breach of duty' },
      { word: 'Verschlimmbessern', pronunciation: 'fer-SHLIM-bes-sern', translation: 'To make things worse by trying to improve' },
      { word: 'Geschwindigkeitsbegrenzung', pronunciation: 'geh-SHVIN-dikh-kyts-beh-gren-tsoong', translation: 'Speed limit' },
      { word: 'Rechtsschutzversicherung', pronunciation: 'REKHTS-shootz-fer-zi-khe-roong', translation: 'Legal protection insurance' },
      { word: 'Handschuhschneeballwerfer', pronunciation: 'HANT-shoo-shnay-bal-ver-fer', translation: 'One who throws snowballs with gloves' },
    ],
  },
  B2: {
    normal: [
      { word: 'Auseinandersetzung', pronunciation: 'ows-eye-NAN-der-ze-tsoong', translation: 'Confrontation / Dispute' },
      { word: 'Selbstvertrauen', pronunciation: 'ZELPST-fer-trow-en', translation: 'Self-confidence' },
      { word: 'Bevölkerungswachstum', pronunciation: 'beh-VÖL-ke-roonks-vakhs-toom', translation: 'Population growth' },
      { word: 'Gleichberechtigung', pronunciation: 'GLYKH-beh-rekh-ti-goong', translation: 'Equal rights' },
      { word: 'unvorhergesehen', pronunciation: 'oon-for-HAYR-geh-zay-en', translation: 'Unforeseen' },
      { word: 'Zusammenhang', pronunciation: 'tsoo-ZA-men-hang', translation: 'Context / Connection' },
      { word: 'Gesellschaft', pronunciation: 'geh-ZEL-shaft', translation: 'Society' },
    ],
    hard: [
      { word: 'Kraftfahrzeughaftpflichtversicherung', pronunciation: 'KRAFT-far-tsoyg-haft-pflisht-fer-zi-khe-roong', translation: 'Motor vehicle liability insurance' },
      { word: 'Arbeitsunfähigkeitsbescheinigung', pronunciation: 'AR-byts-oon-fey-ikh-kyts-beh-shy-ni-goong', translation: 'Certificate of incapacity for work' },
      { word: 'Unabhängigkeitserklärung', pronunciation: 'oon-ap-HENG-ikh-kyts-er-kley-roong', translation: 'Declaration of independence' },
      { word: 'Körperschaftsteuer', pronunciation: 'KÖR-per-shaft-shtoy-er', translation: 'Corporation tax' },
      { word: 'Freizügigkeitsbescheinigung', pronunciation: 'FRY-tsü-ikh-kyts-beh-shy-ni-goong', translation: 'Freedom of movement certificate' },
      { word: 'Donaudampfschifffahrtsgesellschaft', pronunciation: 'DOH-now-dampf-shif-farts-geh-zel-shaft', translation: 'Danube steamship company' },
      { word: 'Rechtsanwaltskanzlei', pronunciation: 'REKHTS-an-valts-kants-ly', translation: 'Law firm' },
    ],
  },
  C1: {
    normal: [
      { word: 'Vergangenheitsbewältigung', pronunciation: 'fer-GANG-en-hyts-beh-vel-ti-goong', translation: 'Coming to terms with the past' },
      { word: 'Entscheidungsfindung', pronunciation: 'ent-SHY-doonks-fin-doong', translation: 'Decision-making process' },
      { word: 'Nachhaltigkeitsstrategie', pronunciation: 'NAKH-hal-tikh-kyts-shtra-teh-gee', translation: 'Sustainability strategy' },
      { word: 'Wohlstandsgesellschaft', pronunciation: 'VOHL-shtants-geh-zel-shaft', translation: 'Affluent society' },
      { word: 'Zweideutigkeit', pronunciation: 'TSVY-doy-tikh-kyt', translation: 'Ambiguity' },
      { word: 'Bewusstseinsstrom', pronunciation: 'beh-VOOST-zyns-shtrohm', translation: 'Stream of consciousness' },
      { word: 'Herrschaftsstrukturen', pronunciation: 'HER-shafts-shtrook-too-ren', translation: 'Power structures' },
    ],
    hard: [
      { word: 'Niederschlagswahrscheinlichkeit', pronunciation: 'NEE-der-shlaks-var-shyn-likh-kyt', translation: 'Precipitation probability' },
      { word: 'Generationsverantwortung', pronunciation: 'geh-neh-ra-TSYOHNS-fer-ant-vor-toong', translation: 'Generational responsibility' },
      { word: 'Selbstverwirklichungstendenzen', pronunciation: 'ZELPST-fer-virk-li-khoonks-ten-dent-sen', translation: 'Self-actualization tendencies' },
      { word: 'Unberechenbarkeit', pronunciation: 'oon-beh-REKH-en-bar-kyt', translation: 'Unpredictability' },
      { word: 'Geschwindigkeitsbegrenzungsschild', pronunciation: 'geh-SHVIN-dikh-kyts-beh-gren-tsoonks-shilt', translation: 'Speed limit sign' },
      { word: 'Donaudampfschifffahrtsgesellschaftskapitän', pronunciation: 'DOH-now-dampf-shif-farts-geh-zel-shafts-ka-pi-teyn', translation: 'Danube steamship company captain' },
      { word: 'Unfallversicherungsgesetz', pronunciation: 'OON-fal-fer-zi-khe-roonks-geh-zets', translation: 'Accident insurance law' },
    ],
  },
  C2: {
    normal: [
      { word: 'Weltanschauung', pronunciation: 'VELT-an-show-oong', translation: 'World view / Philosophy' },
      { word: 'Fingerspitzengefühl', pronunciation: 'FING-er-shpit-sen-geh-fühl', translation: 'Intuitive sensitivity' },
      { word: 'Schadenfreude', pronunciation: 'SHAH-den-froy-deh', translation: 'Pleasure from others\' misfortune' },
      { word: 'Fernweh', pronunciation: 'FERN-vey', translation: 'Wanderlust' },
      { word: 'Zeitgeist', pronunciation: 'TSYT-gyst', translation: 'Spirit of the times' },
      { word: 'Sehnsucht', pronunciation: 'ZAYN-zoukht', translation: 'Deep yearning' },
      { word: 'Verschlimmbessern', pronunciation: 'fer-SHLIM-bes-sern', translation: 'Making things worse by trying to improve' },
    ],
    hard: [
      { word: 'Nahrungsmittelunverträglichkeit', pronunciation: 'NAH-roonks-mi-tel-oon-fer-treyg-likh-kyt', translation: 'Food intolerance' },
      { word: 'Straßenverkehrszulassungsordnung', pronunciation: 'SHTRAH-sen-fer-kayrs-tsoo-la-soonks-ord-noong', translation: 'Road traffic licensing regulations' },
      { word: 'Rechtschreibreformdiskussion', pronunciation: 'REKHTS-shryp-reh-form-dis-koo-syohn', translation: 'Spelling reform discussion' },
      { word: 'Personenbeförderungsgesetz', pronunciation: 'per-ZOH-nen-beh-für-de-roonks-geh-zets', translation: 'Passenger transport law' },
      { word: 'Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz', pronunciation: 'RINT-flysh-e-ti-ke-tee-roonks-Ü-ber-va-khoonks-owf-gah-ben-Ü-ber-trah-goonks-geh-zets', translation: 'Beef labelling supervision task transfer law' },
      { word: 'Grundstücksverkehrsgenehmigungsverordnungszuständigkeitsübertragungsverordnung', pronunciation: '(grónd-shtüks-fer-kayrs-geh-nay-mi-goonks-fer-ord-noonks-tsoo-shten-dikh-kyts-Ü-ber-trah-goonks-fer-ord-noong)', translation: 'Real estate transfer authorisation regulation' },
      { word: 'Gesprächsgegenstand', pronunciation: 'geh-SHPREKHS-gay-gen-shtant', translation: 'Subject of conversation' },
    ],
  },
};

export function getPronunciationWords(level: CEFRLevel, difficulty: PronunciationDifficulty): PronunciationItem[] {
  return DATA[level]?.[difficulty] ?? DATA.A1.normal;
}
