"use client";

import React from "react";

export function RoacsLogo3D({
  size = "md",
  subtitle = "Content Admin",
}: {
  size?: "sm" | "md" | "lg";
  subtitle?: string;
}) {
  const height = size === "sm" ? 24 : size === "lg" ? 38 : 30;

  return (
    <div className={`roacs-logo-3d-wrap roacs-logo-3d-${size}`}>
      <div className="roacs-logo-3d-stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/roacs-logo.png"
          alt="ROACS"
          height={height}
          width={Math.round(height * 3.16)}
          className="roacs-logo-3d-img"
          style={{ height, width: "auto" }}
        />
      </div>
      {subtitle ? (
        <div className="roacs-admin-sidebar-tag">{subtitle}</div>
      ) : null}
    </div>
  );
}
