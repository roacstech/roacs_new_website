"use client";

import React, { useEffect, useRef } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react";

export function RichTextEditor({
  value,
  dir,
  placeholder,
  onChange,
}: {
  value: string;
  dir: "ltr" | "rtl";
  placeholder?: string;
  onChange: (html: string) => void;
}) {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (document.activeElement === el) return;
    if (el.innerHTML !== value) {
      el.innerHTML = value || "";
    }
  }, [value]);

  function exec(command: string, commandValue?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, commandValue);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }

  return (
    <div style={{ border: "1px solid #e2e8f0", background: "#ffffff" }}>
      {/* Clean Formatting Toolbar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 4,
          padding: "6px 8px",
          borderBottom: "1px solid #e2e8f0",
          background: "#f8fafc",
        }}
      >
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("undo");
          }}
          title="Undo"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <Undo2 style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("redo");
          }}
          title="Redo"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <Redo2 style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("bold");
          }}
          title="Bold"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <Bold style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("italic");
          }}
          title="Italic"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <Italic style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("underline");
          }}
          title="Underline"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <Underline style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("strikeThrough");
          }}
          title="Strikethrough"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <Strikethrough style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("insertUnorderedList");
          }}
          title="Bullet List"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <List style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("insertOrderedList");
          }}
          title="Numbered List"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <ListOrdered style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("justifyLeft");
          }}
          title="Align Left"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <AlignLeft style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("justifyCenter");
          }}
          title="Align Center"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <AlignCenter style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("justifyRight");
          }}
          title="Align Right"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <AlignRight style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("formatBlock", "blockquote");
          }}
          title="Quote"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <Quote style={{ width: 13, height: 13 }} />
        </button>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            const url = window.prompt("Enter link URL (https://...)");
            if (url) exec("createLink", url);
          }}
          title="Insert Link"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <Link2 style={{ width: 13, height: 13 }} />
        </button>

        <select
          aria-label="Font Size"
          defaultValue="3"
          onChange={(e) => exec("fontSize", e.target.value)}
          className="roacs-admin-select"
          style={{ width: "auto", padding: "3px 8px", fontSize: 12 }}
        >
          <option value="2">Small</option>
          <option value="3">Normal</option>
          <option value="4">Large</option>
          <option value="5">Heading</option>
        </select>

        <select
          aria-label="Text Color"
          defaultValue="#101d35"
          onChange={(e) => exec("foreColor", e.target.value)}
          className="roacs-admin-select"
          style={{ width: "auto", padding: "3px 8px", fontSize: 12 }}
        >
          <option value="#101d35">Navy</option>
          <option value="#a81010">Crimson</option>
          <option value="#475569">Slate</option>
          <option value="#000000">Black</option>
          <option value="#166534">Green</option>
          <option value="#1d4ed8">Blue</option>
        </select>

        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            exec("removeFormat");
          }}
          title="Clear Formatting"
          className="roacs-admin-btn roacs-admin-btn-secondary roacs-admin-btn-sm"
          style={{ padding: "4px 8px" }}
        >
          <RemoveFormatting style={{ width: 13, height: 13 }} />
        </button>
      </div>

      {/* Editable Area */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        dir={dir}
        data-placeholder={placeholder || "Write your section content here..."}
        onInput={(e) => onChange(e.currentTarget.innerHTML)}
        style={{
          minHeight: 150,
          padding: "12px 14px",
          fontSize: 14,
          lineHeight: 1.65,
          color: "#101d35",
          outline: "none",
        }}
      />
    </div>
  );
}
