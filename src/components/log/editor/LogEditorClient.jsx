"use client";

import { forwardRef, useEffect, useState } from "react";
import LogEditor from "./LogEditor";
import styles from "./LogEditor.module.css";

const LogEditorClient = forwardRef(function LogEditorClient(props, ref) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={styles.wrapper}>
        <div className={styles.loading}>에디터를 로딩 중...</div>
      </div>
    );
  }

  return <LogEditor ref={ref} {...props} />;
});

LogEditorClient.displayName = "LogEditorClient";

export default LogEditorClient;
