"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const KEY = "audience";

/** Saves the visitor's chosen view so the homepage can offer it next time. */
export function RememberAudience({ id }: { id: string }) {
  useEffect(() => {
    try { localStorage.setItem(KEY, id); } catch {}
  }, [id]);
  return null;
}

/** On the homepage: "Welcome back — continue as …" for returning visitors. */
export function WelcomeBack({ labels }: { labels: Record<string, string> }) {
  const [saved, setSaved] = useState<string | null>(null);
  useEffect(() => {
    try {
      const id = localStorage.getItem(KEY);
      if (id && id in labels) setSaved(id);
    } catch {}
  }, [labels]);
  if (!saved) return null;
  const href = saved === "explore" ? "/explore" : `/for/${saved}`;
  return (
    <Link className="welcome-back" href={href}>
      Welcome back. Continue as <b>{labels[saved]}</b> <ArrowUpRight size={14} />
    </Link>
  );
}
