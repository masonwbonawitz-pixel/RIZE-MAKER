import React from "react";

export default function ModeToggle({ mode, setMode }) {
  return (
    <>
      <button
        className={`tb-btn${mode === "editor" ? " mode-active" : ""}`}
        onClick={() => setMode("editor")}
      >
        ✏️ Editor
      </button>
      <button
        className={`tb-btn${mode === "customer" ? " mode-active" : ""}`}
        onClick={() => setMode("customer")}
      >
        👤 Customer
      </button>
    </>
  );
}
