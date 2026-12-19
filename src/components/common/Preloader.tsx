"use client";

import { useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Loader } from "@/components/ui/loader";

const MAX_IMAGE_WAIT_MS = 1000;
const IMAGE_SETTLE_MS = 75;

export function Preloader() {
  const pathname = usePathname();
  const [readyPath, setReadyPath] = useState<string | null>(null);
  const loading = pathname === null || readyPath !== pathname;

  useLayoutEffect(() => {
    if (pathname === null) return;

    const currentPath = pathname;
    let cancelled = false;
    let finished = false;
    const controller = new AbortController();
    const originalOverflow = document.body.style.overflow;
    const seenSources = new WeakMap<HTMLImageElement, string>();
    let timeoutId = 0;

    document.body.style.overflow = "hidden";

    const isInViewport = (image: HTMLImageElement) => {
      const bounds = image.getBoundingClientRect();
      return (
        bounds.bottom >= 0 &&
        bounds.right >= 0 &&
        bounds.top <= window.innerHeight &&
        bounds.left <= window.innerWidth
      );
    };

    const finishPreload = () => {
      if (cancelled || finished) return;
      finished = true;
      window.clearTimeout(timeoutId);
      document.body.style.overflow = originalOverflow;
      setReadyPath(currentPath);
    };

    const waitForImage = (image: HTMLImageElement) =>
      new Promise<void>((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          image.removeEventListener("load", finish);
          image.removeEventListener("error", finish);
          controller.signal.removeEventListener("abort", finish);
          resolve();
        };

        if (image.complete) {
          finish();
          return;
        }

        image.addEventListener("load", finish, { once: true });
        image.addEventListener("error", finish, { once: true });
        controller.signal.addEventListener("abort", finish, { once: true });

        if (image.complete) finish();
      });

    const waitForPageImages = async () => {
      while (!controller.signal.aborted) {
        const newImages = Array.from(document.images).filter((image) => {
          if (!isInViewport(image)) return false;

          const source = `${image.src}|${image.srcset}`;
          if (seenSources.get(image) === source) return false;
          seenSources.set(image, source);
          return true;
        });

        if (newImages.length > 0) {
          await Promise.all(newImages.map(waitForImage));
          continue;
        }

        await new Promise((resolve) =>
          window.setTimeout(resolve, IMAGE_SETTLE_MS),
        );
        if (
          Array.from(document.images).every((image) => {
            if (!isInViewport(image)) return true;
            return seenSources.get(image) === `${image.src}|${image.srcset}`;
          })
        ) {
          break;
        }
      }

      finishPreload();
    };

    timeoutId = window.setTimeout(() => {
      controller.abort();
      finishPreload();
    }, MAX_IMAGE_WAIT_MS);

    void waitForPageImages();

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      controller.abort();
      document.body.style.overflow = originalOverflow;
    };
  }, [pathname]);

  if (!loading) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483647,
        backgroundColor: "#F6F5F1",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Loader size={28} style={{ color: "#A81010" }} />
    </div>
  );
}
