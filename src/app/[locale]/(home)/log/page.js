import { getLogs } from "@/lib/data/log";

export default async function LogPage() {
  const logs = await getLogs();

  return (
    <div>
      {logs.map((log) => (
        <article key={log.id}>
          <time dateTime={log.date ?? undefined}>{log.date}</time>
        </article>
      ))}
    </div>
  );
}
