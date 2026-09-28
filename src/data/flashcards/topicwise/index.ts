// ─── Topic-wise flashcard decks ──────────────────────────────────────────────
//
// Unlike the level-based decks (a1/a2/b1), these are curated by *topic* (e.g.
// "Academic & Higher Education"). Each deck declares its own CEFR `level` and a
// `theme` string that MUST match a label in `src/data/themes.ts` so the deck is
// selectable from the flashcard theme dropdown and served as "pre-generated"
// static cards.
//
// TO ADD A NEW TOPIC:
//   1. Drop a `<topic>.json` file in this folder (copy the shape of an existing one).
//   2. Import it below and add it to the TOPICWISE_DECKS array.
//   3. Add a matching entry to FLASHCARD_THEMES in `src/data/themes.ts`
//      whose `label` equals this deck's `theme`.
// That's it — staticDecks.ts picks the deck up automatically.

import academicHigherEd from './academic_higherEdu.json';
import workplaceBusiness from './02_workplace_business.json';
import governmentPolitics from './03_government_politics.json';
import lawJustice from './04_law_justice.json';
import formalInformalAddress from './05_formal_informal_address.json';
import idiomaticExpressions from './06_idiomatic_expressions.json';
import separableVerbs from './07_separableVerbs.json';
import emotionsPsychology from './08_emotions_psychology.json';
import cultureArtsEntertainment from './09_culture_arts_entertainment.json';
import socialMediaInternet from './10_socialMedia_Internet.json';
import scienceTechnology from './11_science_technology.json';
import economicsFinance from './12_economics_finanance.json';
import healthMedicine from './13_health_medicine.json';
import ethicsSociety from './14_ethics_society.json';
import consumerCultureAdvertising from './15_consumer_culture_advertising.json';
import professionalCommunication from './16_professional_Communication_workplace_language.json';
import politicsInternationalRelations from './17_politics_international_relations.json';
import infrastructureUrbanLife from './18_infrastructure_urban_life.json';
import rhetoricArgumentation from './19_rhetoric_argumentation.json';
import globalIssuesSustainability from './20_globalIssues_Sustainability.json';
import wieWirWohnen from './21_wie_wir_wohnen.json';
import gcseTvFilmMusic from './gcse_tv_film_music.json';
import topicSportHealth from './topic_sport_healthy_lifestyle.json';
import topicFoodDrink from './topic_food_drink.json';
import topicHolidays from './topic_holidays_exchanges.json';
import topicSocialising from './topic_socialising_festivals.json';
import topicWork from './topic_work_future_jobs.json';
import topicSchool from './topic_school_life.json';
import topicEnvironment from './topic_environment_society.json';
import topicLocalArea from './topic_local_area.json';
import topicGeneral from './topic_general_everyday.json';
import topicHomeLife from './topic_home_life.json';
import topicPast from './topic_talking_about_the_past.json';
import topicRestaurant from './topic_restaurant_service.json';
import topicFindingAJob from './topic_finding_a_job.json';
import topicItJobmesse from './topic_it_jobmesse_pitch.json';
import topicPrecision from './topic_precision_synonyms.json';
import topicAmTelefon from './topic_am_telefon.json';
import topicBeimAmt from './topic_beim_amt.json';
import topicBankVersicherung from './topic_bank_versicherung.json';
import topicZahlenSagen from './topic_zahlen_sagen.json';
import topicNotfall from './topic_notfall.json';
import topicAutoVerkehr from './topic_auto_verkehr.json';
import topicHandwerker from './topic_handwerker.json';
import topicElternSchule from './topic_eltern_schule.json';
import topicPraesentationMeinung from './topic_praesentation_meinung.json';
import topicVorsilbenVerben from './topic_vorsilben_verben.json';
import topicVerwechslungsgefahr from './topic_verwechslungsgefahr.json';
import topicPronomen from './topic_pronomen.json';
import topicVerbPraeposition from './topic_verb_praeposition.json';
import topicWortschatzAufwerten from './topic_wortschatz_aufwerten.json';
import topicEndungenDer from './topic_endungen_der.json';
import topicEndungenDie from './topic_endungen_die.json';
import topicEndungenDas from './topic_endungen_das.json';
import topicEndungenAusnahmen from './topic_endungen_ausnahmen.json';
import topicWortfamilien from './topic_wortfamilien.json';
import topicWortbausteine from './topic_wortbausteine.json';
import topicFesteWendungen from './topic_feste_wendungen.json';
import topicPraefixAb from './topic_praefix_ab.json';
import b21Ch1Begegnungen from './b21_ch1_begegnungen.json';
import b21Ch2Arbeit from './b21_ch2_arbeit.json';
import b21Ch3Wandel from './b21_ch3_wandel.json';
import chapter1Time from './chapter_1_time.json';
import chapter2Learning from './chapter_2_learning.json';
import chapter3Home from './chapter_3_home.json';
import chapter4Work from './chapter_4_work.json';
import chapter5Buy from './chapter_5_buy.json';
import chapter6Health from './chapter_6_health.json';
import chapter7Together from './chapter_7_together.json';
import chapter8Nature from './chapter_8_nature.json';

export interface TopicwiseRawCard {
  id: string;
  german: string;
  english: string;
  /** Optional per-card CEFR level; falls back to the deck's level when absent. */
  level?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  phonetics?: string;
  partOfSpeech?: string;
  gender?: string;
  plural?: string;
  forms?: { present?: string; preterite?: string; perfect?: string };
  example1?: { german: string; english: string };
  example2?: { german: string; english: string };
  examples?: Array<{ german: string; english: string }>;
  tags?: string[];
}

export interface TopicwiseDeck {
  topicId: string;
  topicTitle: string;
  /** Must match a FLASHCARD_THEMES label in src/data/themes.ts. */
  theme: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  category?: 'core' | 'life' | 'work' | 'specialized';
  icon?: string;
  description?: string;
  flashcards: TopicwiseRawCard[];
  usageNotes?: string[];
}

export const TOPICWISE_DECKS: TopicwiseDeck[] = [
  academicHigherEd as unknown as TopicwiseDeck,
  workplaceBusiness as unknown as TopicwiseDeck,
  governmentPolitics as unknown as TopicwiseDeck,
  lawJustice as unknown as TopicwiseDeck,
  formalInformalAddress as unknown as TopicwiseDeck,
  idiomaticExpressions as unknown as TopicwiseDeck,
  separableVerbs as unknown as TopicwiseDeck,
  emotionsPsychology as unknown as TopicwiseDeck,
  cultureArtsEntertainment as unknown as TopicwiseDeck,
  socialMediaInternet as unknown as TopicwiseDeck,
  scienceTechnology as unknown as TopicwiseDeck,
  economicsFinance as unknown as TopicwiseDeck,
  healthMedicine as unknown as TopicwiseDeck,
  ethicsSociety as unknown as TopicwiseDeck,
  consumerCultureAdvertising as unknown as TopicwiseDeck,
  professionalCommunication as unknown as TopicwiseDeck,
  politicsInternationalRelations as unknown as TopicwiseDeck,
  infrastructureUrbanLife as unknown as TopicwiseDeck,
  rhetoricArgumentation as unknown as TopicwiseDeck,
  globalIssuesSustainability as unknown as TopicwiseDeck,
  wieWirWohnen as unknown as TopicwiseDeck,
  gcseTvFilmMusic as unknown as TopicwiseDeck,
  topicSportHealth as unknown as TopicwiseDeck,
  topicFoodDrink as unknown as TopicwiseDeck,
  topicHolidays as unknown as TopicwiseDeck,
  topicSocialising as unknown as TopicwiseDeck,
  topicWork as unknown as TopicwiseDeck,
  topicSchool as unknown as TopicwiseDeck,
  topicEnvironment as unknown as TopicwiseDeck,
  topicLocalArea as unknown as TopicwiseDeck,
  topicGeneral as unknown as TopicwiseDeck,
  topicHomeLife as unknown as TopicwiseDeck,
  topicPast as unknown as TopicwiseDeck,
  topicRestaurant as unknown as TopicwiseDeck,
  topicFindingAJob as unknown as TopicwiseDeck,
  topicItJobmesse as unknown as TopicwiseDeck,
  topicPrecision as unknown as TopicwiseDeck,
  topicAmTelefon as unknown as TopicwiseDeck,
  topicBeimAmt as unknown as TopicwiseDeck,
  topicBankVersicherung as unknown as TopicwiseDeck,
  topicZahlenSagen as unknown as TopicwiseDeck,
  topicNotfall as unknown as TopicwiseDeck,
  topicAutoVerkehr as unknown as TopicwiseDeck,
  topicHandwerker as unknown as TopicwiseDeck,
  topicElternSchule as unknown as TopicwiseDeck,
  topicPraesentationMeinung as unknown as TopicwiseDeck,
  topicVorsilbenVerben as unknown as TopicwiseDeck,
  topicVerwechslungsgefahr as unknown as TopicwiseDeck,
  topicPronomen as unknown as TopicwiseDeck,
  topicVerbPraeposition as unknown as TopicwiseDeck,
  topicWortschatzAufwerten as unknown as TopicwiseDeck,
  topicEndungenDer as unknown as TopicwiseDeck,
  topicEndungenDie as unknown as TopicwiseDeck,
  topicEndungenDas as unknown as TopicwiseDeck,
  topicEndungenAusnahmen as unknown as TopicwiseDeck,
  topicWortfamilien as unknown as TopicwiseDeck,
  topicWortbausteine as unknown as TopicwiseDeck,
  topicFesteWendungen as unknown as TopicwiseDeck,
  topicPraefixAb as unknown as TopicwiseDeck,
  b21Ch1Begegnungen as unknown as TopicwiseDeck,
  b21Ch2Arbeit as unknown as TopicwiseDeck,
  b21Ch3Wandel as unknown as TopicwiseDeck,
  chapter1Time as unknown as TopicwiseDeck,
  chapter2Learning as unknown as TopicwiseDeck,
  chapter3Home as unknown as TopicwiseDeck,
  chapter4Work as unknown as TopicwiseDeck,
  chapter5Buy as unknown as TopicwiseDeck,
  chapter6Health as unknown as TopicwiseDeck,
  chapter7Together as unknown as TopicwiseDeck,
  chapter8Nature as unknown as TopicwiseDeck,
];
