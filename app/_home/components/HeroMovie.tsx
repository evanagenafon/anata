"use client";

import { useEffect, useRef, useState } from "react";
import "./hero-movie.css";

/*
 * ヘッダー下のブランドCM（63 秒・音声なし・くり返し再生）
 * 動画にはテロップだけを焼きこみ、ナレーションの文は字幕ファイル（.vtt）から読んでここに重ねる。
 * 文字を HTML で出しておくと、スマホの小さな画面でも読める大きさにできる。
 * 動画・ポスター・字幕は public/video/ に置いてある。
 */

const SRC_PC = "/video/brand-cm.mp4";
const SRC_SP = "/video/brand-cm-720.mp4";

export default function HeroMovie() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<HTMLTrackElement>(null);
  // 字幕は消えるときも文字を残したまま薄くする
  const [caption, setCaption] = useState({ text: "", dark: false, shown: false });
  // 見ている人が止めたら、画面に戻ってきても勝手には動かさない
  const wantPlay = useRef(true);

  useEffect(() => {
    const video = videoRef.current;
    const track = trackRef.current?.track;
    if (!video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    wantPlay.current = !reduce;
    video.muted = true;
    video.preload = reduce ? "none" : "auto";
    video.src = window.matchMedia("(max-width: 767px)").matches ? SRC_SP : SRC_PC;

    const onCue = () => {
      const cue = track?.activeCues?.[0] as VTTCue | undefined;
      setCaption((c) => (cue ? { text: cue.text, dark: cue.id.startsWith("dark"), shown: true } : { ...c, shown: false }));
    };
    if (track) {
      track.mode = "hidden";
      track.addEventListener("cuechange", onCue);
    }

    // 画面から外れているあいだは止めておく
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && wantPlay.current) video.play().catch(() => {});
      else if (!e.isIntersecting) video.pause();
    });
    io.observe(video);

    return () => {
      io.disconnect();
      track?.removeEventListener("cuechange", onCue);
    };
  }, []);

  // ボタンは置かず、動画をクリック（タップ）すると止まる・動く
  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    wantPlay.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="rn-movie">
      <div className="rn-movie-frame">
        <video
          ref={videoRef}
          className="rn-movie-video"
          onClick={toggle}
          poster="/video/brand-cm-poster.webp"
          muted
          loop
          playsInline
          preload="none"
          aria-label="あなたの鑑定士 ブランドムービー"
        >
          <track ref={trackRef} kind="captions" src="/video/brand-cm.ja.vtt" srcLang="ja" label="日本語" />
        </video>
      </div>
      <p className={`rn-movie-cap${caption.shown ? " is-shown" : ""}${caption.dark ? " is-dark" : ""}`}>
        <span>{caption.text}</span>
      </p>
    </div>
  );
}
