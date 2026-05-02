import { ExecutionMethod, functions } from '../appwrite';

export const FUNCTION_DELETE_ACCOUNT = 'deleteUserAccount';

export async function callDeleteAccount(): Promise<void> {
  const execution = await functions.createExecution({
    functionId: FUNCTION_DELETE_ACCOUNT,
    body: JSON.stringify({ confirm: true }),
    async: false,
    xpath: '/',
    method: ExecutionMethod.POST,
    headers: {},
  });

  if (execution.status === 'failed' || execution.responseStatusCode >= 400) {
    let message = 'Account deletion failed. Please try again.';
    try {
      const body = JSON.parse(execution.responseBody);
      if (body?.message) message = body.message;
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }
}

export function clearLocalData(): void {
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k) keys.push(k);
  }
  keys.forEach((k) => localStorage.removeItem(k));
}
