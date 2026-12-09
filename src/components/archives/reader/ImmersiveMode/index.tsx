"use client";

import { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

const STORAGE_KEY = "my-world:immersive-reading";

export default function ImmersiveMode() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    let savedPreference = false;

    try {
      savedPreference = localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      // Storage may be unavailable.
    }

    const frame = requestAnimationFrame(() => {
      setEnabled(savedPreference);

      document.body.classList.toggle("immersive-reading", savedPreference);
    });

    return () => {
      cancelAnimationFrame(frame);

      document.body.classList.remove("immersive-reading");
    };
  }, []);

  const toggleMode = () => {
    const nextValue = !enabled;

    setEnabled(nextValue);

    document.body.classList.toggle("immersive-reading", nextValue);

    try {
      localStorage.setItem(STORAGE_KEY, String(nextValue));
    } catch {
      // Keep the current preference for this session.
    }
  };

  return (
    <button
      type='button'
      aria-pressed={enabled}
      onClick={toggleMode}
      className={`flex cursor-pointer items-center gap-3 border px-4 py-2.5 text-xs tracking-widest transition-colors ${
        enabled
          ? "border-secondary bg-secondary/10 text-secondary"
          : "border-primary/30 text-primary hover:bg-primary/10"
      }`}
    >
      {enabled ? (
        <FaEyeSlash aria-hidden='true' />
      ) : (
        <FaEye aria-hidden='true' />
      )}

      <span>IMMERSIVE_MODE:</span>

      <span>{enabled ? "ON" : "OFF"}</span>
    </button>
  );
}
