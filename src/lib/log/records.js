import "server-only";

import { createLogSupabaseServiceRoleClient } from "@/lib/supabase/log/server";

const LOG_COLUMNS = "id, created_at, date, contents";
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isEditorDocument(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function pickLogPayload(body) {
  const payload = {};

  if (Object.prototype.hasOwnProperty.call(body ?? {}, "date")) {
    const date = body.date;

    if (date == null || date === "") {
      payload.date = null;
    } else if (typeof date !== "string" || !DATE_PATTERN.test(date)) {
      throw new Error("date must be YYYY-MM-DD.");
    } else {
      payload.date = date;
    }
  }

  if (Object.prototype.hasOwnProperty.call(body ?? {}, "contents")) {
    if (!isEditorDocument(body.contents)) {
      throw new Error("contents must be an Editor.js document.");
    }

    payload.contents = body.contents;
  }

  return payload;
}

export async function listLogRecords() {
  const supabase = createLogSupabaseServiceRoleClient();
  const { data, error } = await supabase
    .from("log")
    .select(LOG_COLUMNS)
    .order("date", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  return { data, error };
}

export async function getLogRecord(id) {
  const supabase = createLogSupabaseServiceRoleClient();
  const { data, error } = await supabase
    .from("log")
    .select(LOG_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  return { data, error };
}

export async function createLogRecord(payload) {
  const supabase = createLogSupabaseServiceRoleClient();
  const { data, error } = await supabase
    .from("log")
    .insert(payload)
    .select(LOG_COLUMNS)
    .single();

  return { data, error };
}

export async function updateLogRecord(id, payload) {
  const supabase = createLogSupabaseServiceRoleClient();
  const { data, error } = await supabase
    .from("log")
    .update(payload)
    .eq("id", id)
    .select(LOG_COLUMNS)
    .maybeSingle();

  return { data, error };
}

export async function deleteLogRecord(id) {
  const supabase = createLogSupabaseServiceRoleClient();
  const { data, error } = await supabase
    .from("log")
    .delete()
    .eq("id", id)
    .select("id")
    .maybeSingle();

  return { data, error };
}
