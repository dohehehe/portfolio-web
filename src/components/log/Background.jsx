// src/components/VideoBackground.js
"use client";

import { useEffect, useState } from "react";
import styles from "@/components/log/Background.module.css";

export default function VideoBackground() {
  const [videoUrl, setVideoUrl] = useState(null);

  useEffect(() => {
    // 우리가 만든 내부 API 호출
    fetch("/api/random-video")
      .then((res) => res.json())
      .then((data) => {
        if (data.videoUrl) setVideoUrl(data.videoUrl);
      })
      .catch((err) => console.error("비디오 로드 실패:", err));
  }, []);

  // 로딩 중에는 검은 화면 표시
  if (!videoUrl) return <div className="fixed inset-0 bg-black" />;

  return (
    <div className={styles.videoBack}>
      <video src={videoUrl} autoPlay loop muted playsInline />
      {/* 영상 위에 어두운 딤(Dim) 처리를 하여 글씨 가독성을 높입니다 */}
      <div className={styles.filterBack} />
    </div>
  );
}
