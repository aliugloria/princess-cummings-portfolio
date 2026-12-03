import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function ProjectLink({ href, label }: { href: string; label: string }) {
  return (
    <Link className="project-open" href={href} aria-label={label}>
      <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.5} />
    </Link>
  );
}
