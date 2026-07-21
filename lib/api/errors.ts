import { jsonError } from "@/lib/api/response";

export class ApiRouteError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly status = 400,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiRouteError";
  }
}

export function handleApiError(error: unknown) {
  if (error instanceof ApiRouteError) {
    return jsonError(error.code, error.message, error.status, error.details);
  }

  console.error("[api]", error);

  return jsonError(
    "INTERNAL_ERROR",
    "An unexpected error occurred.",
    500,
  );
}
