"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, ExternalLink, Play, X } from "lucide-react";

/**
 * A "Watch video" button that opens an Instagram post in a modal player.
 * Instagram's embed only loads after the visitor clicks, so it never slows
 * the page down or sets third-party cookies for people who don't watch.
 */
export function InstagramVideoButton({
  postId,
  title,
  videoFile,
  slide,
  className = "",
}: {
  postId: string;
  title: string;
  /** Self-hosted video (e.g. "/videos/aurora-pulse.mp4"). Plays directly instead of the Instagram embed. */
  videoFile?: string;
  /** For carousel posts: which slide holds the video. Instagram's embed always opens on slide 1. */
  slide?: number;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  // true only in the browser (portals need document.body)
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const postUrl = `https://www.instagram.com/p/${postId}/`;

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={`group inline-flex items-center gap-2.5 rounded-full bg-ink py-1.5 pl-1.5 pr-5 text-sm font-semibold text-white transition-colors hover:bg-plum ${className}`}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink transition-transform group-hover:scale-105">
          <Play size={14} className="ml-0.5 fill-current" />
        </span>
        Watch the video
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-[100] flex items-center justify-center bg-plum-deep/80 p-4 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={title}
                  className="relative flex max-h-[90vh] w-full max-w-[440px] flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-2xl"
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
                    <p className="truncate text-sm font-semibold text-ink">{title}</p>
                    <div className="flex items-center gap-1">
                      <a
                        href={postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open on Instagram"
                        className="flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-sand hover:text-ink"
                      >
                        <ExternalLink size={16} />
                      </a>
                      <button
                        ref={closeRef}
                        type="button"
                        onClick={() => setOpen(false)}
                        aria-label="Close video"
                        className="flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-sand hover:text-ink"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                  {videoFile ? (
                    <video
                      src={videoFile}
                      controls
                      autoPlay
                      playsInline
                      className="max-h-[calc(90vh-58px)] w-full bg-black"
                    />
                  ) : (
                    <>
                      {slide && slide > 1 && (
                        <p className="flex items-center justify-center gap-1.5 bg-plum-tint px-4 py-2 text-xs font-semibold text-plum">
                          Tap <ChevronRight size={14} className="rounded-full bg-white shadow-sm" /> on the photo to play the video
                        </p>
                      )}
                      <iframe
                        src={`${postUrl}embed/`}
                        title={title}
                        className="h-[min(720px,calc(90vh-58px))] w-full border-0 bg-white"
                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                        scrolling="no"
                      />
                    </>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
