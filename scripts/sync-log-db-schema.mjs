import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import {
  buildSchemaModuleSource,
  fetchDatabaseSchema,
} from "./lib/fetchSchema.mjs";
import { getLogSupabaseSchemaEnv } from "./lib/loadEnv.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GENERATED_DIR = path.resolve(
  __dirname,
  "../src/lib/supabase/log/generated"
);
const SYNC_COMMAND = "npm run db:sync:log";

async function main() {
  const env = getLogSupabaseSchemaEnv();
  const schema = await fetchDatabaseSchema(env);

  fs.mkdirSync(GENERATED_DIR, { recursive: true });

  const jsonPath = path.join(GENERATED_DIR, "database.schema.json");
  const jsPath = path.join(GENERATED_DIR, "database.schema.js");

  fs.writeFileSync(jsonPath, `${JSON.stringify(schema, null, 2)}\n`);
  fs.writeFileSync(
    jsPath,
    `${buildSchemaModuleSource(schema, { syncCommand: SYNC_COMMAND })}\n`
  );

  console.log(`Synced ${schema.tables.length} log tables from ${env.url}`);
  console.log(`- ${path.relative(process.cwd(), jsonPath)}`);
  console.log(`- ${path.relative(process.cwd(), jsPath)}`);

  for (const table of schema.tables) {
    const columns = table.columns
      .map((column) => {
        const typeLabel = column.format ?? column.type;
        return `${column.name}: ${typeLabel}`;
      })
      .join(", ");

    console.log(`  • ${table.name} (${columns})`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
