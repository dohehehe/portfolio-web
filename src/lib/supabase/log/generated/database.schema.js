/**
 * AUTO-GENERATED FILE — DO NOT EDIT MANUALLY
 * Run `npm run db:sync:log` after changing Supabase tables.
 *
 * Synced at: 2026-12-10T15:37:05.804Z
 * Source: https://uqpgwjmikzqhnrelztrl.supabase.co
 */

export const databaseSchema = {
  "syncedAt": "2026-12-10T15:37:05.804Z",
  "supabaseUrl": "https://uqpgwjmikzqhnrelztrl.supabase.co",
  "tables": [
    {
      "name": "log",
      "columns": [
        {
          "name": "id",
          "type": "string",
          "format": "uuid",
          "nullable": false,
          "default": "gen_random_uuid()",
          "isPrimaryKey": true,
          "foreignKey": null
        },
        {
          "name": "created_at",
          "type": "string",
          "format": "timestamp with time zone",
          "nullable": false,
          "default": "now()",
          "isPrimaryKey": false,
          "foreignKey": null
        },
        {
          "name": "contents",
          "type": "unknown",
          "format": "jsonb",
          "nullable": false,
          "default": null,
          "isPrimaryKey": false,
          "foreignKey": null
        },
        {
          "name": "date",
          "type": "string",
          "format": "date",
          "nullable": true,
          "default": null,
          "isPrimaryKey": false,
          "foreignKey": null
        }
      ]
    }
  ]
};

export const tableNames = [
  "log"
];

