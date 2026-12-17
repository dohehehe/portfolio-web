import "server-only";

export const LOG_IMAGE_BUCKET =
  process.env.LOG_SUPABASE_STORAGE_BUCKET ?? "log";

function getLogSupabaseUrl() {
  return (process.env.LOG_SUPABASE_URL ?? "").replace(/\/$/, "");
}

export function parseLogImageStoragePath(url) {
  if (!url || typeof url !== "string") {
    return null;
  }

  const supabaseUrl = getLogSupabaseUrl();

  if (!supabaseUrl) {
    return null;
  }

  const prefix = `${supabaseUrl}/storage/v1/object/public/${LOG_IMAGE_BUCKET}/`;

  if (!url.startsWith(prefix)) {
    return null;
  }

  const path = decodeURIComponent(url.slice(prefix.length));

  if (!path.startsWith("images/")) {
    return null;
  }

  return path;
}
