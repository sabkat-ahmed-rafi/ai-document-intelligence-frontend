import { env } from "@/config";
import { DocumentProgressEvent } from "../types";

/**
 * Subscribes to real-time Server-Sent Events (SSE) for a specific document's
 * stage-by-stage processing pipeline (downloading -> parsing -> chunking -> embedding -> summarizing).
 */
export async function streamDocumentProgress(
  documentId: string,
  onEvent: (event: DocumentProgressEvent) => void,
  options?: {
    signal?: AbortSignal;
    onError?: (error: Error) => void;
    onComplete?: () => void;
  }
): Promise<void> {
  const url = `${env.API_BASE_URL}/documents/${documentId}/progress`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "text/event-stream",
        "Cache-Control": "no-cache",
      },
      credentials: "include",
      signal: options?.signal,
    });

    if (!response.ok) {
      throw new Error(`Failed to connect to progress stream: HTTP ${response.status}`);
    }

    if (!response.body) {
      throw new Error("No response body received for progress stream");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const blocks = buffer.split("\n\n");
        buffer = blocks.pop() || "";

        for (const block of blocks) {
          if (!block.trim()) continue;

          let currentEvent = "progress";
          let currentData = "";

          const lines = block.split("\n");
          for (const line of lines) {
            if (line.startsWith("event: ")) {
              currentEvent = line.slice(7).trim();
            } else if (line.startsWith("data: ")) {
              currentData = line.slice(6).trim();
            }
          }

          if (currentData) {
            try {
              const parsed = JSON.parse(currentData);
              if (currentEvent === "progress") {
                onEvent(parsed as DocumentProgressEvent);
                if (parsed.is_terminal || parsed.status === "completed" || parsed.status === "failed") {
                  options?.onComplete?.();
                  return;
                }
              }
            } catch {
              // Ignore ping or malformed chunks
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }
  } catch (err: unknown) {
    if (err instanceof Error && err.name === "AbortError") {
      return;
    }
    options?.onError?.(err instanceof Error ? err : new Error(String(err)));
  }
}

/**
 * Subscribes to the authenticated user's global document progress channel.
 * Broadcasts progress and terminal events for any document being processed.
 */
export async function streamUserDocumentsProgress(
  onEvent: (event: DocumentProgressEvent) => void,
  options?: {
    signal?: AbortSignal;
    onError?: (error: Error) => void;
  }
): Promise<void> {
  const url = `${env.API_BASE_URL}/documents/progress/stream`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "text/event-stream",
        "Cache-Control": "no-cache",
      },
      credentials: "include",
      signal: options?.signal,
    });

    if (!response.ok) {
      throw new Error(`Failed to connect to user progress stream: HTTP ${response.status}`);
    }

    if (!response.body) {
      throw new Error("No response body received for progress stream");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const blocks = buffer.split("\n\n");
        buffer = blocks.pop() || "";

        for (const block of blocks) {
          if (!block.trim()) continue;

          let currentEvent = "progress";
          let currentData = "";

          const lines = block.split("\n");
          for (const line of lines) {
            if (line.startsWith("event: ")) {
              currentEvent = line.slice(7).trim();
            } else if (line.startsWith("data: ")) {
              currentData = line.slice(6).trim();
            }
          }

          if (currentData) {
            try {
              const parsed = JSON.parse(currentData);
              if (currentEvent === "progress") {
                onEvent(parsed as DocumentProgressEvent);
              }
            } catch {
              // Ignore ping or heartbeat frames
            }
          }
        }
      }
    } finally {
      reader.releaseLock();
    }
  } catch (err: unknown) {
    if (err instanceof Error && err.name === "AbortError") {
      return;
    }
    options?.onError?.(err instanceof Error ? err : new Error(String(err)));
  }
}
