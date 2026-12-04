import React, { useState } from "react";
import { Icon, cx } from "./ui.jsx";
import { IMAGES, VIDEOS } from "./images.js";

/* Pictures and videos come only from src/images.js (set in code).
   There is no upload, replace or remove control, so visitors cannot change them.
   If a slot has a video, it plays with normal player controls; the picture
   for the same slot (if any) becomes the video's cover image.
   If the video file is missing or cannot be decoded, a clear message is shown instead
   of a black player. With nothing set, a quiet placeholder frame is shown. */
function VideoBox({ src, poster, label }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div role="alert" className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-paper2 p-4 text-center text-ink">
        <Icon name="TriangleAlert" size={24} className="text-warn" />
        <p className="text-sm font-semibold">This video can't be played.</p>
        <p className="max-w-[46ch] text-xs text-muted">
          Check that <span className="font-mono">{src}</span> exists next to portfolio.html, and that the file is an MP4 encoded with H.264 (H.265/HEVC will not play in most browsers).
        </p>
      </div>
    );
  }
  return (
    <video
      key={src}
      src={src}
      poster={poster || undefined}
      controls
      playsInline
      preload="metadata"
      aria-label={label}
      onError={() => setFailed(true)}
      className="h-full w-full object-contain"
    >
      Your browser can't play this video.
    </video>
  );
}

export function ImageSlot({ id, kind = "shot", icon = "ImageIcon", alt = "", className = "" }) {
  const src = IMAGES[id] || null;
  const video = VIDEOS[id] || null;
  const portrait = kind === "portrait";
  return (
    <div className={cx("relative overflow-hidden border border-ink", video ? "bg-ink" : "bg-paper2", portrait ? "aspect-[4/5]" : "aspect-video", className)}>
      {video ? (
        <VideoBox src={video} poster={src} label={alt} />
      ) : src ? (
        <img src={src} alt={alt} draggable={false} className="h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-muted" aria-hidden="true">
          {portrait ? <span className="font-mono text-5xl font-bold tracking-tight text-ink">FA</span> : <Icon name={icon} size={28} />}
        </div>
      )}
    </div>
  );
}
