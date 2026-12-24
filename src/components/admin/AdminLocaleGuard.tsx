"use client";

import React, { useEffect } from "react";

export function AdminLocaleGuard({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const html = document.documentElement;
    const prevLang = html.lang;
    const prevDir = html.dir;

    html.lang = "en";
    html.dir = "ltr";

    return () => {
      html.lang = prevLang || "en";
      html.dir = prevDir || "ltr";
    };
  }, []);

  return (
    <div lang="en" dir="ltr" className="roacs-admin-locale-root">
      {children}
    </div>
  );
}
