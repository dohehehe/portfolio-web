import "server-only";

import { createCachedQuery, DATA_CACHE_TAG } from "@/lib/data/cache";
import {
  createLogSupabaseServerClient,
  createLogSupabaseServiceRoleClient,
} from "@/lib/supabase/log/server";

const LOG_COLUMNS = "id, created_at, date, contents";

function mapLogRecord(record) {
  return {
    id: record.id,
    createdAt: record.created_at,
    date: record.date,
    contents: record.contents,
  };
}

function logQueryError(error, label) {
  const raw =
    process.env.LOG_SUPABASE_URL ?? process.env.NEXT_PUBLIC_LOG_SUPABASE_URL;
  let host = "unset";

  try {
    host = new URL(raw).host;
  } catch {
    host = "unset";
  }

  console.error(`Failed to ${label} (${host}):`, error.message);
}

async function selectLogs(supabase, filters) {
  let query = supabase
    .from("log")
    .select(LOG_COLUMNS)
    .order("date", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (filters?.id) {
    query = supabase
      .from("log")
      .select(LOG_COLUMNS)
      .eq("id", filters.id)
      .maybeSingle();
  }

  return query;
}

async function readWithFallback(filters, label) {
  const supabase = createLogSupabaseServerClient();
  const first = await selectLogs(supabase, filters);

  if (!first.error) {
    return first.data;
  }

  logQueryError(first.error, label);

  if (!process.env.LOG_SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error(first.error.message);
  }

  const admin = createLogSupabaseServiceRoleClient();
  const second = await selectLogs(admin, filters);

  if (second.error) {
    logQueryError(second.error, `${label} with service role`);
    throw new Error(second.error.message);
  }

  return second.data;
}

const fetchLogRecords = createCachedQuery(
  async () => {
    const data = await readWithFallback(null, "fetch logs");
    return data ?? [];
  },
  {
    key: ["log-list-v3"],
    tags: [DATA_CACHE_TAG.log],
  }
);

const fetchLogRecordById = createCachedQuery(
  async (id) => readWithFallback({ id }, "fetch log"),
  {
    key: ["log-by-id-v3"],
    tags: [DATA_CACHE_TAG.log],
  }
);

export async function getLogs() {
  try {
    const records = await fetchLogRecords();
    return records.map(mapLogRecord);
  } catch (error) {
    console.error("Failed to fetch logs:", error);
    return [];
  }
}

export async function getLog(id) {
  try {
    const record = await fetchLogRecordById(id);

    if (!record) {
      return null;
    }

    return mapLogRecord(record);
  } catch (error) {
    console.error("Failed to fetch log:", error);
    return null;
  }
}
