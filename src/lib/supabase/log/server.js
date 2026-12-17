import "server-only";

import { createClient } from "@supabase/supabase-js";

function getLogSupabaseEnv() {
  const url = process.env.LOG_SUPABASE_URL;
  const key = process.env.LOG_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing LOG_SUPABASE_URL or LOG_SUPABASE_PUBLISHABLE_KEY environment variables."
    );
  }

  return { url, key };
}

export function createLogSupabaseServerClient() {
  const { url, key } = getLogSupabaseEnv();

  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export function createLogSupabaseServiceRoleClient() {
  const url = process.env.LOG_SUPABASE_URL;
  const key = process.env.LOG_SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing LOG_SUPABASE_URL or LOG_SUPABASE_SERVICE_ROLE_KEY environment variables."
    );
  }

  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
