"use client";

import { useRef } from "react";
import type { ReactNode, ToggleEvent } from "react";

function WorkIndicator() {
  return <span className="work-indicator" aria-hidden="true" />;
}

export default function WorkSection({
  selected,
  all,
}: {
  selected: ReactNode;
  all: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const disclosureRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  function handleToggle({ currentTarget }: ToggleEvent<HTMLDetailsElement>) {
    const section = sectionRef.current;
    if (!currentTarget.open || !section) return;

    const top = section.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight / 2) {
      section.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }

  function expandFromBottom() {
    const disclosure = disclosureRef.current;
    if (!disclosure) return;

    disclosure.open = true;
    sectionRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    summaryRef.current?.focus({ preventScroll: true });
  }

  return (
    <section
      ref={sectionRef}
      id="selected-work"
      className="selected-work"
      aria-labelledby="selected-work-title"
    >
      <div className="work-heading">
        <h2 id="selected-work-title">
          <span className="work-when-collapsed">Selected works</span>
          <span className="work-when-expanded">All work</span>
        </h2>
        <WorkIndicator />
      </div>
      <details
        ref={disclosureRef}
        className="work-disclosure"
        onToggle={handleToggle}
      >
        <summary ref={summaryRef} className="work-summary">
          <span className="pill pill-outline work-toggle">
            <span className="work-when-collapsed">See more</span>
            <span className="work-when-expanded">See less</span>
          </span>
        </summary>
        <div id="all-work-projects" className="all-work-grid">
          {all}
        </div>
        <p className="work-footer all-work-note">
          More good things are coming...
        </p>
      </details>
      <div className="project-list work-selected">{selected}</div>
      <div className="work-footer work-when-collapsed">
        <WorkIndicator />
        <button
          type="button"
          className="pill pill-outline work-toggle"
          aria-controls="all-work-projects"
          aria-expanded={false}
          onClick={expandFromBottom}
        >
          See more
        </button>
      </div>
    </section>
  );
}
