import { databaseSchema, tableNames } from "./generated/database.schema.js";

export { databaseSchema as logDatabaseSchema, tableNames as logTableNames };

export function getLogDatabaseSchema() {
  return databaseSchema;
}

export function getLogTableNames() {
  return [...tableNames];
}

export function getLogTable(tableName) {
  return (
    databaseSchema.tables.find((table) => table.name === tableName) ?? null
  );
}

export function getLogTableColumns(tableName) {
  const table = getLogTable(tableName);

  if (!table) {
    return null;
  }

  return table.columns.map((column) => ({ ...column }));
}

export function getLogColumn(tableName, columnName) {
  const table = getLogTable(tableName);

  if (!table) {
    return null;
  }

  return table.columns.find((column) => column.name === columnName) ?? null;
}

export function hasLogTable(tableName) {
  return tableNames.includes(tableName);
}
