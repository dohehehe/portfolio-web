"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import LogEditor from "@/components/log/editor/LogEditorClient";
import { useCreateLog } from "@/hooks/log";
import { saveLogContents } from "./formUtils";
import styles from "../AdminForm.module.css";

export default function LogCreateForm() {
  const router = useRouter();
  const contentsRef = useRef(null);
  const [date, setDate] = useState("");
  const [submitError, setSubmitError] = useState(null);
  const { create, loading } = useCreateLog();

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError(null);

    try {
      await create({
        date: date || null,
        contents: await saveLogContents(contentsRef),
      });

      router.push("/admin?tab=log");
      router.refresh();
    } catch (error) {
      setSubmitError(error.message ?? "Log 생성에 실패했습니다.");
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Log 생성</h1>
          <p className={styles.description}>log 테이블</p>
        </div>
        <Link className={styles.backLink} href="/admin?tab=log">
          목록으로
        </Link>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          date
          <input
            className={styles.input}
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>

        <div className={styles.field}>
          contents
          <LogEditor ref={contentsRef} holderId="editor-log-contents" />
        </div>

        {submitError ? <p className={styles.error}>{submitError}</p> : null}

        <button
          className={styles.submitButton}
          type="submit"
          disabled={loading}
        >
          {loading ? "저장 중..." : "생성"}
        </button>
      </form>
    </div>
  );
}
