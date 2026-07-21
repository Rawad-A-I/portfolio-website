import { jsonSuccess } from "@/lib/api/response";

export async function GET() {
  return jsonSuccess({
    status: "ok",
    service: "portfolio-website",
    timestamp: new Date().toISOString(),
  });
}
