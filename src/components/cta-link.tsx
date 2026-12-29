import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Cta } from "@/site.config";

/** Button link: internal routes use next/link; external URLs open in a new tab; mailto/PDF links are plain anchors. */
export function CtaLink({ cta, className }: { cta: Cta; className: string }) {
  const body = <>{cta.label} <ArrowUpRight size={16} /></>;
  if (/^https?:/.test(cta.href)) return <a className={className} href={cta.href} target="_blank" rel="noreferrer">{body}</a>;
  if (/^mailto:|\.pdf$/.test(cta.href)) return <a className={className} href={cta.href}>{body}</a>;
  return <Link className={className} href={cta.href}>{body}</Link>;
}
