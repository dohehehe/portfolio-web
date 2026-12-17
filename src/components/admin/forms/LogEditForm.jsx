"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LogEditor from "@/components/log/editor/LogEditorClient";
import { useDeleteLog, useLog, useUpdateLog } from "@/hooks/log";
import { saveLogContents } from "./formUtils";
import styles from "../AdminForm.module.css";

export default function LogEditForm({ id }) {
  const router = useRouter();
  const contentsRef = useRef(null);
  const [date, setDate] = useState("");
  const [submitError, setSubmitError] = useState(null);
  const { data: logItem, loading, error } = useLog(id);
  const { update, loading: updating } = useUpdateLog();
  const { remove, loading: deleting } = useDeleteLog();

  useEffect(() => {
    if (!logItem) {
      return;
    }

    setDate(logItem.date ?? "");
  }, [logItem]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError(null);

    try {
      await update(id, {
        date: date || null,
        contents: await saveLogContents(contentsRef),
      });

      router.push("/admin?tab=log");
      router.refresh();
    } catch (err) {
      setSubmitError(err.message ?? "Log 수정에 실패했습니다.");
    }
  }

  async function handleDelete() {
    if (!window.confirm("이 log 항목을 삭제할까요?")) {
      return;
    }

    setSubmitError(null);

    try {
      await remove(id);
      router.push("/admin?tab=log");
      router.refresh();
    } catch (err) {
      setSubmitError(err.message ?? "Log 삭제에 실패했습니다.");
    }
  }

  if (loading) {
    return <p className={styles.status}>불러오는 중...</p>;
  }

  if (error) {
    return <p className={styles.error}>{error.message}</p>;
  }

  if (!logItem) {
    return <p className={styles.error}>Log를 찾을 수 없습니다.</p>;
  }

  const saving = updating || deleting;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Log 수정</h1>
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

        <div className={styles.field} key={logItem.id}>
          contents
          <LogEditor
            ref={contentsRef}
            holderId="editor-log-contents"
            data={logItem.contents}
          />
        </div>

        {submitError ? <p className={styles.error}>{submitError}</p> : null}

        <div className={styles.formActions}>
          <button
            className={styles.submitButton}
            type="submit"
            disabled={saving}
          >
            {updating ? "저장 중..." : "수정 저장"}
          </button>

          <button
            className={styles.deleteButton}
            type="button"
            disabled={saving}
            onClick={handleDelete}
          >
            {deleting ? "삭제 중..." : "삭제"}
          </button>
        </div>
      </form>
    </div>
  );
}
