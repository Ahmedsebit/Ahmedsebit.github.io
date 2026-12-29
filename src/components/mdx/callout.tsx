import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Info, OctagonAlert } from "lucide-react";

const icons = { info: Info, warning: AlertTriangle, danger: OctagonAlert, success: CheckCircle2 };

/** <Callout type="warning" title="Heads up">Body text</Callout> */
export function Callout({ type = "info", title, children }: { type?: keyof typeof icons; title?: string; children: ReactNode }) {
  const Icon = icons[type] ?? Info;
  return (
    <aside className={`callout callout-${type}`}>
      {title ? <div className="callout-title"><Icon size={15} /> {title}</div> : null}
      <div>{children}</div>
    </aside>
  );
}
