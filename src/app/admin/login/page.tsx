"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock, Mail } from "lucide-react";
import { RoacsLogo3D } from "@/components/admin/RoacsLogo3D";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Login failed. Please try again.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="roacs-admin-login-page">
      <div className="roacs-admin-login-card">
        <div className="roacs-admin-login-brand">
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
            <RoacsLogo3D size="lg" subtitle="" />
          </div>
          <h1 className="roacs-admin-login-title">Admin Portal</h1>
          <p className="roacs-admin-login-subtitle">
            Sign in to manage content, analytics, and SEO health.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="roacs-admin-form-stack">
          <div className="roacs-admin-field">
            <label className="roacs-admin-label" htmlFor="admin-email">
              Email
            </label>
            <div className="roacs-admin-input-wrap">
              <Mail className="roacs-admin-input-icon" />
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@roacs.com"
                className="roacs-admin-input with-icon"
              />
            </div>
          </div>

          <div className="roacs-admin-field">
            <label className="roacs-admin-label" htmlFor="admin-password">
              Password
            </label>
            <div className="roacs-admin-input-wrap">
              <Lock className="roacs-admin-input-icon" />
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="roacs-admin-input with-icon"
              />
            </div>
          </div>

          {error ? (
            <div className="roacs-admin-alert roacs-admin-alert-error">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="roacs-admin-btn roacs-admin-btn-primary roacs-admin-btn-full"
          >
            {loading ? (
              <Loader2 className="roacs-admin-spin" style={{ width: 16, height: 16 }} />
            ) : null}
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
