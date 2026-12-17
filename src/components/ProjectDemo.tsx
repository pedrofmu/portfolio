"use client";

import { playVideo } from "./playVideo";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  description?: string;
  play: string;
  pause: string;
  titleId: string;
};

export default function ProjectDemo({ src, poster, description, play, pause, titleId }: Props) {
  const media = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const manual = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = player.current;
    const frame = media.current;
    if (!video || !frame || !("IntersectionObserver" in window)) return;

    const mobile = window.matchMedia("(max-width: 760px) and (hover: none)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visibility = 0;
    let autoPlaying = false;

    function sync() {
      if (!video) return;

      const autoAllowed = mobile.matches && !reducedMotion.matches;
      if (autoPlaying && (!autoAllowed || visibility < 0.1)) {
        video.pause();
        autoPlaying = false;
      }
      if (!autoAllowed || visibility < 0.6 || manual.current || !video.paused || video.ended) return;

      autoPlaying = true;
      void playVideo(video, src).catch(() => {
        autoPlaying = false;
      });
    }

    const observer = new IntersectionObserver(([entry]) => {
      visibility = entry.intersectionRatio;
      sync();
    }, { threshold: [0.1, 0.6] });

    observer.observe(frame);
    mobile.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      mobile.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, [src]);

  return (
    <div ref={media} className="project-media">
      <div className="project-frame" data-playing={playing}>
        <video
          ref={player}
          className="project-video"
          aria-hidden="true"
          disablePictureInPicture
          muted
          playsInline
          preload="none"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => setPlaying(false)}
        />
        <Image
          className="project-cover"
          src={poster}
          alt=""
          fill
          sizes="(max-width: 760px) 90vw, (max-width: 1162px) 40vw, 460px"
        />
        <button
          type="button"
          className="project-play"
          aria-labelledby={`${titleId}-play ${titleId}`}
          aria-describedby={description ? `${titleId}-description` : undefined}
          onClick={() => {
            const video = player.current;
            if (!video) return;
            manual.current = true;
            if (video.paused || video.ended) void playVideo(video, src).catch(() => {});
            else video.pause();
          }}
        >
          <span className="project-play-label" id={`${titleId}-play`}>
            <svg width="16" height="16" viewBox={playing ? "0 0 20 20" : "0 0 16 16"} fill="currentColor" aria-hidden="true">
              <path d={playing ? "M4 3h4v14H4zm8 0h4v14h-4z" : "M4 2v12l10-6z"} />
            </svg>
            {playing ? <span className="sr-only">{pause}</span> : play}
          </span>
          {description && <span className="sr-only" id={`${titleId}-description`}>{description}</span>}
        </button>
      </div>
    </div>
  );
}
