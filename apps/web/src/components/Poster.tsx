import { memo } from "react";

const getInitials = (title: string) => {
  const words = title.split(" ").filter(Boolean);
  if (!words.length) {
    return "?";
  }
  return words
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
};

type PosterProps = {
  src?: string | null;
  title: string;
  className?: string;
};

const Poster = ({ src, title, className }: PosterProps) => {
  if (!src) {
    return (
      <div className={`poster-fallback ${className || ""}`.trim()}>
        <span>{getInitials(title)}</span>
      </div>
    );
  }

  return (
    <div className={`poster-image ${className || ""}`.trim()}>
      <img src={src} alt={title} loading="lazy" />
    </div>
  );
};

const MemoizedPoster = memo(Poster);
MemoizedPoster.displayName = "Poster";

export default MemoizedPoster;
