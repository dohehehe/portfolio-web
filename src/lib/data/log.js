import "server-only";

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

const fetchLogRecords = createCachedQuery(
  async () => {
    const supabase = createLogSupabaseServerClient();
    const { data, error } = await supabase
      .from("log")
      .select(LOG_COLUMNS)
      .order("date", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false });

    if (error) {
      return [];
    }

    return data ?? [];
  },
  {
    key: ["log-list"],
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

    if (error) {
      return null;
    }

    return data;
  },
  {
    key: ["log-by-id"],
    tags: [DATA_CACHE_TAG.log],
  }
);

export async function getLogs() {
  const records = await fetchLogRecords();

  return records.map(mapLogRecord);
}

export async function getLog(id) {
  const record = await fetchLogRecordById(id);

  if (!record) {
    return null;
  }

  return mapLogRecord(record);
}
