// src/app/api/random-video/route.js
import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.PIXABAY_API_KEY;

  // 💡 q를 빼고, 대신 검색 풀을 100개(최대)로 늘립니다.
  // editors_choice=true를 붙이면 퀄리티가 검증된 영상들 중에서만 랜덤으로 뽑아옵니다.
  const url = `https://pixabay.com/api/videos/?key=${apiKey}&per_page=100`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (!data.hits || data.hits.length === 0) {
      return NextResponse.json(
        { error: "영상을 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    // 100개의 고화질 영상 중 무작위로 1개 선택
    const randomIndex = Math.floor(Math.random() * data.hits.length);
    const randomVideo = data.hits[randomIndex];

    const videoUrl =
      randomVideo.videos.medium.url || randomVideo.videos.small.url;

    return NextResponse.json({ videoUrl });
  } catch (error) {
    return NextResponse.json(
      { error: "서버 에러가 발생했습니다." },
      { status: 500 }
    );
  }
}
