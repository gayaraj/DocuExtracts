// Record rendering exceptions so a failed page includes its underlying cause.
export function onRequestError(error: unknown, request: {path: string; method: string}) {
  console.error("Page request failed", request.method, request.path,
    error instanceof Error ? {name: error.name, message: error.message, stack: error.stack} : String(error));
}
