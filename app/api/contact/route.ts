import { handleApiError } from "@/lib/api/errors";
import { jsonError, jsonSuccess } from "@/lib/api/response";
import { validateContactPayload } from "@/lib/validation/contact";

export async function POST(request: Request) {
  try {
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return jsonError("INVALID_JSON", "Request body must be valid JSON.", 400);
    }

    const validation = validateContactPayload(body);

    if (!validation.ok) {
      return jsonError(
        "VALIDATION_ERROR",
        "Contact form validation failed.",
        422,
        validation.errors,
      );
    }

    // Stub: wire to email provider or CRM when ready.
    return jsonSuccess(
      {
        received: true,
        message: "Contact submission accepted.",
      },
      202,
    );
  } catch (error) {
    return handleApiError(error);
  }
}
