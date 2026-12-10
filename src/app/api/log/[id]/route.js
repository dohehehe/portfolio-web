import { apiError, supabaseError } from "@/lib/api/errors";
import { requireAdmin } from "@/lib/api/requireAdmin";
import { revalidateDataCache } from "@/lib/data/revalidate";
import {
  deleteLogRecord,
  getLogRecord,
  pickLogPayload,
  updateLogRecord,
} from "@/lib/log/records";

export async function GET(_request, { params }) {
  try {
    const { response: unauthorized } = await requireAdmin();

    if (unauthorized) {
      return unauthorized;
    }

    const { id } = await params;
    const { data, error } = await getLogRecord(id);

    if (error) {
      return supabaseError(error, "Failed to fetch log.");
    }

    if (!data) {
      return apiError("log not found.", 404);
    }

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}

export async function PATCH(request, { params }) {
  try {
    const { response: unauthorized } = await requireAdmin();

    if (unauthorized) {
      return unauthorized;
    }

    const { id } = await params;
    const body = await request.json();
    const payload = pickLogPayload(body);

    if (Object.keys(payload).length === 0) {
      return apiError("Request body must include date or contents.", 400);
    }

    const { data, error } = await updateLogRecord(id, payload);

    if (error) {
      return supabaseError(error, "Failed to update log.");
    }

    if (!data) {
      return apiError("log not found.", 404);
    }

    revalidateDataCache("log", { id, record: data });

    return Response.json(data);
  } catch (error) {
    const status = error.message?.includes("must be") ? 400 : 500;
    return apiError(error.message, status);
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { response: unauthorized } = await requireAdmin();

    if (unauthorized) {
      return unauthorized;
    }

    const { id } = await params;
    const { data, error } = await deleteLogRecord(id);

    if (error) {
      return supabaseError(error, "Failed to delete log.");
    }

    if (!data) {
      return apiError("log not found.", 404);
    }

    revalidateDataCache("log", { id, record: data });

    return Response.json(data);
  } catch (error) {
    return apiError(error.message, 500);
  }
}
