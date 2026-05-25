import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { Loader2 } from "lucide-react";

interface Props {
  src?: string;
  poster?: string;
  autoPlay?: boolean;
  onEnded?: () => void;
}

/**
 * Video player wrapper that supports HLS (.m3u8) and standard video URLs.
 * Future-ready hooks for playback speed, quality selection, and subtitles.
 */
export function VideoPlayer({ src, poster, autoPlay, onEnded }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) {
      setLoading(false);
      return;
    }
    setLoading(true);
    hlsRef.current?.destroy();
    hlsRef.current = null;

    const isHls = src.toLowerCase().includes(".m3u8");
    if (isHls) {
      if (Hls.isSupported()) {
        const hls = new Hls({ enableWorker: true });
        hls.loadSource(src);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => setLoading(false));
        hls.on(Hls.Events.ERROR, (_e, data) => {
          if (data.fatal) setLoading(false);
        });
        hlsRef.current = hls;
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        // Safari native HLS
        video.src = src;
        video.addEventListener("loadedmetadata", () => setLoading(false), { once: true });
      }
    } else {
      video.src = src;
      video.addEventListener("loadedmetadata", () => setLoading(false), { once: true });
    }

    return () => {
      hlsRef.current?.destroy();
      hlsRef.current = null;
    };
  }, [src]);

  return (
    <div className="group relative aspect-video w-full overflow-hidden rounded-xl border bg-black shadow-sm">
      {!src ? (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-white/70">
          No video source available yet.
        </div>
      ) : (
        <>
          <video
            ref={videoRef}
            poster={poster}
            controls
            autoPlay={autoPlay}
            playsInline
            onEnded={onEnded}
            className="absolute inset-0 h-full w-full bg-black"
          />
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
              <Loader2 className="h-8 w-8 animate-spin text-white/80" />
            </div>
          )}
        </>
      )}
    </div>
  );
}