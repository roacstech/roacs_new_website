"use client";

import React, { useId, useRef, useState } from "react";
import { FieldLabel, type CustomField } from "@puckeditor/core";
import { ImagePlus, Link2, Loader2, Trash2, Upload } from "lucide-react";

function normalizeMediaInput(raw: string): string {
  const val = raw.trim();
  if (!val) return "";
  if (
    val.startsWith("http://") ||
    val.startsWith("https://") ||
    val.startsWith("/") ||
    val.startsWith("data:")
  ) {
    return val;
  }
  return `/api/media/${val.replace(/^\/+/, "")}`;
}

export function S3ImageInput({
  label,
  value,
  onChange,
  folder = "blogs",
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  folder?: string;
}) {
  const inputId = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [showUrlBox, setShowUrlBox] = useState(false);
  const [imgBroken, setImgBroken] = useState(false);
  const [error, setError] = useState("");

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as {
        ok?: boolean;
        url?: string;
        key?: string;
        error?: string;
      };
      if (!res.ok || !json.url) {
        setError(json.error || "Upload failed");
        return;
      }
      setImgBroken(false);
      onChange(json.url);
    } catch {
      setError("Network error uploading file");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const previewSrc = normalizeMediaInput(value || "");

  return (
    <FieldLabel label={label}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {previewSrc && !imgBroken ? (
          <div
            style={{
              border: "1px solid #e2e8f0",
              borderRadius: 5,
              background: "#f8fafc",
              overflow: "hidden",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewSrc}
              alt={label}
              onError={() => setImgBroken(true)}
              style={{
                display: "block",
                width: "100%",
                maxHeight: 132,
                objectFit: "cover",
              }}
            />
          </div>
        ) : (
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              padding: "16px 10px",
              border: "1.5px dashed #cbd5e1",
              borderRadius: 5,
              background: "#f8fafc",
              color: "#475569",
              fontSize: 12,
              cursor: uploading ? "wait" : "pointer",
            }}
          >
            <ImagePlus size={18} style={{ color: "#101d35" }} />
            <span>{value && imgBroken ? "Photo missing — Click to Re-upload" : "Click to choose photo"}</span>
          </button>
        )}

        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <input
            ref={fileRef}
            type="file"
            accept=".webp,.png,.jpg,.jpeg,.avif,.gif"
            onChange={handleFileSelect}
            style={{ display: "none" }}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            style={{
              flex: 1,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              padding: "7px 10px",
              fontSize: 12,
              fontWeight: 600,
              background: "#101d35",
              color: "#ffffff",
              border: "none",
              borderRadius: 4,
              cursor: uploading ? "not-allowed" : "pointer",
            }}
          >
            {uploading ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <Upload size={13} />
            )}
            <span>
              {uploading
                ? "Uploading..."
                : previewSrc && !imgBroken
                  ? "Replace Photo"
                  : "Upload Photo"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowUrlBox((v) => !v)}
            title="Paste image URL or path"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "7px 9px",
              background: showUrlBox ? "#f1f5f9" : "#fff",
              color: "#334155",
              border: "1px solid #cbd5e1",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            <Link2 size={13} />
          </button>

          {value ? (
            <button
              type="button"
              onClick={() => {
                setImgBroken(false);
                onChange("");
              }}
              title="Remove image"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "7px 9px",
                background: "#fff",
                color: "#a81010",
                border: "1px solid #fecaca",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              <Trash2 size={13} />
            </button>
          ) : null}
        </div>

        {showUrlBox ? (
          <input
            id={inputId}
            type="text"
            value={value || ""}
            onChange={(e) => {
              setImgBroken(false);
              onChange(e.target.value);
            }}
            placeholder="Paste image URL (https://... or /images/...)"
            style={{
              width: "100%",
              padding: "7px 10px",
              fontSize: 12,
              border: "1px solid #cbd5e1",
              borderRadius: 4,
              background: "#ffffff",
              color: "#101d35",
              boxSizing: "border-box",
            }}
          />
        ) : null}

        {error ? (
          <div style={{ fontSize: 11, color: "#a81010" }}>{error}</div>
        ) : null}
      </div>
    </FieldLabel>
  );
}

export function createS3ImageField(
  label = "Image",
  folder = "blogs"
): CustomField<string> {
  return {
    type: "custom",
    label,
    render: ({ field, value, onChange }) => (
      <S3ImageInput
        label={field.label || label}
        value={typeof value === "string" ? value : ""}
        onChange={onChange}
        folder={folder}
      />
    ),
  };
}
