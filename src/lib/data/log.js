import "server-only";

import { connection } from "next/server";
import { createCachedQuery, DATA_CACHE_TAG } from "@/lib/data/cache";
import { createLogSupabaseServerClient } from "@/lib/supabase/log/server";

const LOG_COLUMNS = "id, created_at, date, contents";

function mapLogRecord(record) {
  return {
    id: record.id,
    createdAt: record.created_at,
    date: record.date,
    contents: record.contents,
  };
}

function rejectLogQuery(error, label) {
  if (!error) {
    return;
  }

  const host = (() => {
    const raw =
      process.env.LOG_SUPABASE_URL ?? process.env.NEXT_PUBLIC_LOG_SUPABASE_URL;

    try {
      return new URL(raw).host;
    } catch {
      return "unset";
    }
  })();

  console.error(`Failed to ${label} (${host}):`, error.message);
  throw new Error(`Failed to ${label}: ${error.message}`);
}

const fetchLogRecords = createCachedQuery(
  async () => {
    const supabase = createLogSupabaseServerClient();
    const { data, error } = await supabase
      .from("log")
      .select(LOG_COLUMNS)
      .order("date", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false });

    rejectLogQuery(error, "fetch logs");

    return data ?? [];
  },
  {
    key: ["log-list-v2"],
    tags: [DATA_CACHE_TAG.log],
  }
);

const fetchLogRecordById = createCachedQuery(
  async (id) => {
    const supabase = createLogSupabaseServerClient();
    const { data, error } = await supabase
      .from("log")
      .select(LOG_COLUMNS)
      .eq("id", id)
      .maybeSingle();

    rejectLogQuery(error, "fetch log");

    return data;
  },
  {
    key: ["log-by-id-v2"],
    tags: [DATA_CACHE_TAG.log],
  }
);

export async function getLogs() {
  await connection();
  const records = await fetchLogRecords();

  return records.map(mapLogRecord);
}

export async function getLog(id) {
  await connection();
  const record = await fetchLogRecordById(id);

  if (!record) {
    return null;
  }

  return mapLogRecord(record);
}
