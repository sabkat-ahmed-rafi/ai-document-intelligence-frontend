import { env } from "@/config";
import { streamSse } from "@/lib/sse-client";
import { DocumentProgressEvent } from "../types";

interface ProgressStreamOptions {
  signal?: AbortSignal;
  onError?: (error: Error) => void;
  onComplete?: () => void;
}

async function subscribeProgress(
  url: string,
  onEvent: (event: DocumentProgressEvent) => void,
  stopOnTerminal: boolean,
  options?: ProgressStreamOptions
): Promise<void> {
  try {
    await streamSse(url, {
      method: "GET",
      signal: options?.signal,
      onEvent: ({ event, data }) => {
        if (event !== "progress") return;
        try {
          const parsed = JSON.parse(data) as DocumentProgressEvent;
          onEvent(parsed);
          if (
            stopOnTerminal &&
            (parsed.is_terminal || parsed.status === "completed" || parsed.status === "failed")
          ) {
            options?.onComplete?.();
            return false;
          }
        } catch {
          // Ignore heartbeat frames
        }
      },
    });
  } catch (err: unknown) {
    if (err instanceof Error && err.name === "AbortError") return;
    options?.onError?.(err instanceof Error ? err : new Error(String(err)));
  }
}

export function streamDocumentProgress(
  documentId: string,
  onEvent: (event: DocumentProgressEvent) => void,
  options?: ProgressStreamOptions
): Promise<void> {
  return subscribeProgress(
    `${env.API_BASE_URL}/documents/${documentId}/progress`,
    onEvent,
    true,
    options
  );
}

export function streamUserDocumentsProgress(
  onEvent: (event: DocumentProgressEvent) => void,
  options?: Omit<ProgressStreamOptions, "onComplete">
): Promise<void> {
  return subscribeProgress(
    `${env.API_BASE_URL}/documents/progress/stream`,
    onEvent,
    false,
    options
  );
}
