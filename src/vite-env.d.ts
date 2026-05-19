/// <reference types="vite/client" />

declare namespace JSX {
  interface IntrinsicElements {
    'stripe-pricing-table': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      'pricing-table-id': string;
      'publishable-key': string;
      'customer-email'?: string;
      'client-reference-id'?: string;
    };
  }
}

interface ImportMetaEnv {
  readonly VITE_APPWRITE_ENDPOINT?: string;
  readonly VITE_APPWRITE_PROJECT_ID?: string;
  readonly VITE_WEB_APP_URL?: string;
  readonly VITE_PUBLIC_APP_URL?: string;
  readonly VITE_MOBILE_OAUTH_CALLBACK_URL?: string;
  readonly VITE_MOBILE_OAUTH_REDIRECT_URL?: string;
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
