export interface SseEvent {
  event: string;
  data: string;
}

export interface StreamSseOptions {
  method?: "GET" | "POST";
  body?: unknown;
  signal?: AbortSignal;
  onEvent: (event: SseEvent) => boolean | void;
}

/**
 * Shared Server-Sent Events (SSE) fetch stream consumer.
 * Sends credentials (HTTP-only auth cookies) and yields parsed `event:` / `data:` blocks.
 * Return `false` from `onEvent` to stop reading early.
 */
export async function streamSse(url: string, options: StreamSseOptions): Promise<void> {
  const { method = "GET", body, signal, onEvent } = options;

  const headers: Record<string, string> = {
    Accept: "text/event-stream",
    "Cache-Control": "no-cache",
  };
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(url, {
    method,
    headers,
    credentials: "include",
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(errText || `Stream request failed (HTTP ${response.status})`);
  }

  if (!response.body) {
    throw new Error("Stream response did not include a readable body.");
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

        let eventName = "message";
        let dataPayload = "";

        for (const line of block.split("\n")) {
          if (line.startsWith("event:")) {
            eventName = line.slice(6).trim();
          } else if (line.startsWith("data:")) {
            dataPayload = line.slice(5).trim();
          }
        }

        if (!dataPayload) continue;
        const shouldContinue = onEvent({ event: eventName, data: dataPayload });
        if (shouldContinue === false) return;
      }
    }
  } finally {
    reader.releaseLock();
  }
}
