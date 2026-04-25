/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PONS_API_KEY?: string;
  readonly VITE_PONS_PROXY_URL?: string;
  // Free language data layer
  readonly VITE_OPENTHESAURUS_BASE_URL?: string;
  readonly VITE_KAIKKI_BASE_URL?: string;
  readonly VITE_KAIKKI_DATA_URL?: string;
  readonly VITE_GERMAN_VERBS_API_BASE_URL?: string;
  readonly VITE_TATOEBA_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
