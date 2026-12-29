"use client";

import { Palette } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { accentPresets, siteConfig, type AccentPreset } from "@/site.config";

export const ACCENT_STORAGE_KEY = "accent";

export function AccentPicker() {
  const [open, setOpen] = useState(false);
  const [accent, setAccent] = useState<AccentPreset>(siteConfig.theme.accent);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const current = document.documentElement.dataset.accent as AccentPreset | undefined;
    if (current) setAccent(current);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const choose = (preset: AccentPreset) => {
    document.documentElement.dataset.accent = preset;
    try { localStorage.setItem(ACCENT_STORAGE_KEY, preset); } catch {}
    setAccent(preset);
    setOpen(false);
  };

  return (
    <div className="accent-picker" ref={ref}>
      <button className="icon-button" aria-label="Change accent colour" aria-expanded={open} title="Accent colour" onClick={() => setOpen((o) => !o)}>
        <Palette size={16} />
      </button>
      {open && (
        <div className="accent-menu" role="group" aria-label="Accent colours">
          {accentPresets.map((preset) => (
            <button key={preset} className="accent-swatch" data-swatch={preset} aria-pressed={accent === preset} aria-label={preset} title={preset} onClick={() => choose(preset)} />
          ))}
        </div>
      )}
    </div>
  );
}
