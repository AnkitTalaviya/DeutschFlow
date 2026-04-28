import { Capacitor } from '@capacitor/core';

export type ContactImportResult =
  | { ok: true; emails: string[] }
  | {
      ok: false;
      reason: 'unsupported' | 'insecure' | 'denied' | 'cancelled' | 'empty' | 'error';
      message: string;
    };

export function isContactImportSupported(): boolean {
  // The web Contact Picker API (navigator.contacts.select) does not work inside
  // a Capacitor WebView — it is a browser-only API.
  if (Capacitor.isNativePlatform()) return false;
  return (
    typeof window !== 'undefined' &&
    window.isSecureContext &&
    'contacts' in navigator &&
    typeof (navigator as any).contacts?.select === 'function'
  );
}

export function getContactImportUnavailableReason(): string {
  if (Capacitor.isNativePlatform()) {
    return 'Search by name above to find friends.';
  }
  if (typeof window === 'undefined') {
    return 'Not available in this environment.';
  }
  if (!window.isSecureContext) {
    return 'Contact access requires a secure (HTTPS) connection.';
  }
  if (!('contacts' in navigator) || typeof (navigator as any).contacts?.select !== 'function') {
    return 'Contact import is not supported on this browser. Search by name above.';
  }
  return 'Contact import is unavailable.';
}

export async function pickContacts(): Promise<ContactImportResult> {
  if (!isContactImportSupported()) {
    return {
      ok: false,
      reason: 'unsupported',
      message: getContactImportUnavailableReason(),
    };
  }

  try {
    const contacts = (navigator as any).contacts;
    const selected: any[] = await contacts.select(['name', 'email'], { multiple: true });

    if (!selected || selected.length === 0) {
      return { ok: false, reason: 'cancelled', message: 'No contacts were selected.' };
    }

    const emails: string[] = selected.flatMap((c: any) =>
      Array.isArray(c.email) ? c.email : [],
    );

    if (emails.length === 0) {
      return {
        ok: false,
        reason: 'empty',
        message: 'Selected contacts have no email addresses.',
      };
    }

    return { ok: true, emails };
  } catch (err: any) {
    if (err?.name === 'AbortError') {
      return { ok: false, reason: 'cancelled', message: 'Contacts picker was closed.' };
    }
    if (err?.name === 'SecurityError' || String(err?.message).toLowerCase().includes('permission')) {
      return {
        ok: false,
        reason: 'denied',
        message: 'Permission to access contacts was denied. Allow access in your device settings.',
      };
    }
    return {
      ok: false,
      reason: 'error',
      message: 'Could not access contacts. Please try again.',
    };
  }
}
