"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Link2,
  Mail,
  MessageCircle,
  Share2,
  X,
} from "lucide-react";

interface BlogShareMenuProps {
  url: string;
  title: string;
  summary?: string;
  buttonLabel?: string;
  instagramHint?: string;
  isDraft?: boolean;
  liveHref?: string;
  variant?: "article" | "editor" | "dark";
}

function FacebookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function XSocialIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function BlogShareMenu({
  url,
  title,
  summary = "",
  buttonLabel = "Share",
  instagramHint = "Link copied — paste in your Instagram post, story or bio.",
  isDraft = false,
  liveHref,
  variant = "article",
}: BlogShareMenuProps) {
  const [open, setOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<"link" | "insta" | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const shareText = summary ? `${title} — ${url}` : `${title} ${url}`;
  const encodedText = encodeURIComponent(shareText);

  async function copyText(text: string, key: "link" | "insta") {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2600);
  }

  function handleInstagramShare() {
    void copyText(`${title}\n${url}`, "insta");
    window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
  }

  async function handleNativeShare() {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: summary || title, url });
        setOpen(false);
      } catch {
        // User canceled native share
      }
    }
  }

  const canNativeShare =
    typeof navigator !== "undefined" && typeof navigator.share === "function";

  const triggerClass =
    variant === "editor"
      ? "roacs-puck-tool-btn"
      : variant === "dark"
        ? "bav-share-btn is-dark"
        : "bav-share-btn";

  return (
    <div ref={wrapRef} className="roacs-share-wrap">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={triggerClass}
        aria-expanded={open}
        aria-haspopup="dialog"
        title="Share article & social links"
      >
        <Share2 size={13} aria-hidden="true" />
        <span>{buttonLabel}</span>
      </button>

      {open ? (
        <div
          className="roacs-share-popover"
          role="dialog"
          aria-label="Share this blog article"
        >
          <div className="roacs-share-head">
            <span className="roacs-share-title">Share Article</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="roacs-share-close"
              aria-label="Close share menu"
            >
              <X size={13} />
            </button>
          </div>

          {isDraft ? (
            <div className="roacs-share-note">
              Draft mode: Publish first so public readers can open this link.
            </div>
          ) : null}

          {copiedKey === "insta" ? (
            <div className="roacs-share-toast">{instagramHint}</div>
          ) : null}

          <div className="roacs-share-grid">
            <button
              type="button"
              onClick={() => void copyText(url, "link")}
              className="roacs-share-item is-primary"
            >
              {copiedKey === "link" ? <Check size={14} /> : <Link2 size={14} />}
              <span>{copiedKey === "link" ? "Link Copied!" : "Copy Hyperlink"}</span>
            </button>

            <button
              type="button"
              onClick={handleInstagramShare}
              className="roacs-share-item is-insta"
            >
              <InstagramIcon />
              <span>Instagram</span>
            </button>

            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="roacs-share-item is-fb"
            >
              <FacebookIcon />
              <span>Facebook</span>
            </a>

            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="roacs-share-item is-li"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>

            <a
              href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="roacs-share-item"
            >
              <XSocialIcon />
              <span>X (Twitter)</span>
            </a>

            <a
              href={`https://wa.me/?text=${encodedText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="roacs-share-item is-wa"
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`mailto:?subject=${encodedTitle}&body=${encodedText}`}
              className="roacs-share-item"
            >
              <Mail size={14} aria-hidden="true" />
              <span>Email Link</span>
            </a>

            {canNativeShare ? (
              <button
                type="button"
                onClick={() => void handleNativeShare()}
                className="roacs-share-item"
              >
                <Share2 size={14} aria-hidden="true" />
                <span>More Apps</span>
              </button>
            ) : liveHref && !isDraft ? (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="roacs-share-item"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Open Blog</span>
              </a>
            ) : null}
          </div>

          <div className="roacs-share-url-row">
            <input
              type="text"
              readOnly
              value={url}
              aria-label="Blog link URL"
              className="roacs-share-url-input"
              onClick={(e) => e.currentTarget.select()}
            />
            <button
              type="button"
              onClick={() => void copyText(url, "link")}
              className="roacs-share-copy-mini"
              title="Copy link"
              aria-label="Copy link"
            >
              {copiedKey === "link" ? <Check size={13} /> : <Copy size={13} />}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
