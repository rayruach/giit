"use client";

import { useEffect, useRef, useState } from "react";

const videoPoster =
  "https://images.pexels.com/videos/8048324/pexels-photo-8048324.jpeg?cs=tinysrgb&dpr=1&w=1200";
const videoSource =
  "https://videos.pexels.com/video-files/8048324/8048324-hd_1920_1080_25fps.mp4";

export function ScrollAutoplayVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const expandedVideoRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const expandedRef = useRef(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (expandedRef.current) return;
          video.muted = true;
          video.play().catch((error: unknown) => {
            if (error instanceof DOMException && error.name === "AbortError") return;
            console.error("Could not autoplay the GIIT video.", error);
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const inlineVideo = videoRef.current;
    const expandedVideo = expandedVideoRef.current;

    if (expanded) {
      if (dialog && !dialog.open) dialog.showModal();
      expandedVideo?.play().catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.error("Could not play the expanded GIIT video.", error);
      });
      return;
    }

    if (dialog?.open) dialog.close();
    expandedVideo?.pause();

    if (expandedRef.current) {
      expandedRef.current = false;
      const bounds = inlineVideo?.getBoundingClientRect();
      if (inlineVideo && bounds && bounds.bottom > 0 && bounds.top < window.innerHeight) {
        inlineVideo.play().catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "AbortError") return;
          console.error("Could not resume the GIIT video.", error);
        });
      }
    }
  }, [expanded]);

  function openExpandedVideo() {
    expandedRef.current = true;
    videoRef.current?.pause();
    setExpanded(true);
  }

  function closeExpandedVideo() {
    setExpanded(false);
  }

  return (
    <>
      <video
        ref={videoRef}
        className="giit-video"
        loop
        muted
        playsInline
        preload="none"
        poster={videoPoster}
        aria-label="Video of a person speaking"
      >
        <source src={videoSource} type="video/mp4" />
        {"Your browser does not support video playback."}
      </video>
      <button
        className="giit-video-expand"
        type="button"
        onClick={openExpandedVideo}
        aria-label="Open video larger"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" />
        </svg>
      </button>
      <dialog
        ref={dialogRef}
        className="giit-video-dialog"
        aria-label="Expanded GIIT video"
        onClose={closeExpandedVideo}
      >
        <div className="giit-video-dialog-content">
          <button
            className="giit-video-close"
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close expanded video"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          </button>
          <video
            ref={expandedVideoRef}
            controls
            loop
            muted
            playsInline
            preload="none"
            poster={videoPoster}
            aria-label="Expanded video of a person speaking"
          >
            <source src={videoSource} type="video/mp4" />
            {"Your browser does not support video playback."}
          </video>
        </div>
      </dialog>
    </>
  );
}
