import { apiError, supabaseError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/api/requireAdmin";
import { revalidateDataCache } from "@/lib/data/revalidate";
import {
  createLogRecord,
  listLogRecords,
  pickLogPayload,
} from "@/lib/log/records";

export async function GET() {
  try {
    const { response: unauthorized } = await requireAdmin();

    if (unauthorized) {
      return unauthorized;
    }

    const { data, error } = await listLogRecords();

    if (error) {
      return supabaseError(error, "Failed to fetch log.");
    }

    return Response.json(data ?? []);
  } catch (error) {
    return apiError(error.message, 500);
  }
}

export async function POST(request) {
  try {
    const { response: unauthorized } = await requireAdmin();

    if (unauthorized) {
      return unauthorized;
    }

    const body = await request.json();
    const payload = pickLogPayload(body);

    if (!Object.prototype.hasOwnProperty.call(payload, "contents")) {
      return apiError("contents is required.", 400);
    }

    const { data, error } = await createLogRecord(payload);

    if (error) {
      return supabaseError(error, "Failed to create log.");
    }

    revalidateDataCache("log", { id: data.id, record: data });

    return Response.json(data, { status: 201 });
  } catch (error) {
    const status = error.message?.includes("must be") ? 400 : 500;
    return apiError(error.message, status);
  }
}
