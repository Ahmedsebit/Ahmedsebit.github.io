import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getSocialLinks } from "@/components/social-links";
export const metadata: Metadata = { title: "Contact" };
/* Contact links come from src/site.config.ts → email / social / cvUrl */
export default function ContactPage() {
  return <div className="container content-page"><span className="eyebrow">CONTACT / COLLABORATION</span><h1>Let&apos;s talk about<br /><em>interesting problems.</em></h1><p className="page-lede">For conversations about software engineering, applied AI, research collaborations, or relevant professional opportunities, you can reach me through the channels below.</p><div className="contact-methods">{getSocialLinks().map((l) => <a key={l.key} href={l.href} {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}><l.icon /><span><small>{l.label.toUpperCase()}</small><b>{l.display}</b></span><ArrowUpRight /></a>)}</div></div>;
}
