/// <reference types="vite/client" />

interface ImportMetaEnv {
  // Backend URL for local dev (empty = same origin in production)
  readonly VITE_BACKEND_URL?: string;
  // Dictionary APIs
  readonly VITE_PONS_API_KEY?: string;
  readonly VITE_PONS_PROXY_URL?: string;
  // Free language data services
  readonly VITE_OPENTHESAURUS_BASE_URL?: string;
  readonly VITE_TATOEBA_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
