import { ExecutionMethod, functions } from '../appwrite';

const CONTENT_FUNCTION_ID = import.meta.env.VITE_APPWRITE_CONTENT_FUNCTION_ID?.trim();

export async function executeContentAction<T>(action: string, payload: Record<string, unknown> = {}): Promise<T | null> {
  if (!CONTENT_FUNCTION_ID) {
    return null;
  }

  const execution = await functions.createExecution({
    functionId: CONTENT_FUNCTION_ID,
    body: JSON.stringify({ action, ...payload }),
    async: false,
    method: ExecutionMethod.POST,
  });

  if (execution.status !== 'completed' || execution.responseStatusCode >= 400) {
    throw new Error(execution.errors || `Content function failed: ${execution.status}`);
  }

  return JSON.parse(execution.responseBody || 'null') as T;
}
