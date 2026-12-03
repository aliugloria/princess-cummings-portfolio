import { Plus } from "lucide-react";

export function ReachOut({ href }: { href: string }) {
  return (
    <a className="pill pill-primary" href={href}>
      <Plus aria-hidden="true" size={18} strokeWidth={2.25} />
      Reach Out
    </a>
  );
}
