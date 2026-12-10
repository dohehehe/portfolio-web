import VideoBackground from "@/components/log/Background";

export default function LogLayout({ children }) {
  return (
    <div>
      <VideoBackground />
      {children}
    </div>
  );
}
