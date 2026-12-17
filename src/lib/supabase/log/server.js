import "server-only";

import { createClient } from "@supabase/supabase-js";

function logSupabaseFetch(input, init) {
  return fetch(input, { ...init, cache: "no-store" });
}

function getLogSupabaseUrl() {
  return process.env.LOG_SUPABASE_URL ?? process.env.NEXT_PUBLIC_LOG_SUPABASE_URL;
}

function getLogSupabaseEnv() {
  const url = getLogSupabaseUrl();
  const key =
    process.env.LOG_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_LOG_SUPABASE_PUBLISHABLE_KEY;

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
    global: {
      fetch: logSupabaseFetch,
    },
  });
}

export function createLogSupabaseServiceRoleClient() {
  const url = getLogSupabaseUrl();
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
    global: {
      fetch: logSupabaseFetch,
    },
  });
}
