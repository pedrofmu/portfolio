"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { playVideo } from "./playVideo";

const src = "/marca/telar.mp4";

export default function Telar({ pause, play }: { pause: string; play: string }) {
  const film = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const manualPause = useRef(false);
  useEffect(() => {
    const video = film.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (!visible || manualPause.current || reduced.matches) video.pause();
      else playVideo(video, src).catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="loom">
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          <filter id="duotono" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              {/* Tinta, óxido y luz cálida en sRGB. */}
              <feFuncR type="table" tableValues=".106 .710 .949" />
              <feFuncG type="table" tableValues=".129 .333 .863" />
              <feFuncB type="table" tableValues=".149 .165 .796" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <div className="loom-film" data-playing={playing} data-started={started}>
        <video ref={film} muted loop playsInline preload="none" aria-hidden="true"
          onPlaying={() => {
            setStarted(true);
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 size-full object-cover" />
        {!started && (
          <Image src="/marca/telar.webp" alt="" fill preload sizes="100vw" className="object-cover" />
        )}
      </div>
      <button type="button" aria-label={playing ? pause : play} onClick={() => {
        const video = film.current;
        if (!video) return;
        manualPause.current = playing;
        if (playing) video.pause();
        else playVideo(video, src).catch(() => {});
      }} className="absolute bottom-[16px] grid size-11 cursor-pointer place-items-center rounded-[var(--radio-1)] border-0 bg-transparent">
        <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M4 3h4v14H4zm8 0h4v14h-4z" : "M5 2l12 8-12 8z"} />
        </svg>
      </button>
    </div>
  );
}
