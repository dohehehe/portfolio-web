import EditorViewer from "@/components/editor/EditorViewer";
import styles from "@/components/log/editor/LogEditor.module.css";
import { getLogs } from "@/lib/data/log";
import Link from "next/link";

const ASCII_ART_RUN = "...ᘛ⁐̤ᕐᐷ";
const ASCII_ART_RUN_HREF = "https://www.doheekwak.com/work";

export default async function LogPage({ params }) {
  const { locale } = await params;
  const logs = await getLogs();

  return (
    <>
      <div className={styles.button}>
        <button>
          <Link href={ASCII_ART_RUN_HREF}>{ASCII_ART_RUN}</Link>
        </button>
      </div>
      <div className={styles.list}>
        {logs.map((log) => (
          <article key={log.id} className={styles.article}>
            <time className={styles.date} dateTime={log.date ?? undefined}>
              {log.date}
            </time>
            <EditorViewer
              data={log.contents}
              styles={styles}
              rootClassName={styles.editorContent}
            />
          </article>
        ))}
      </div>
    </>
  );
}
