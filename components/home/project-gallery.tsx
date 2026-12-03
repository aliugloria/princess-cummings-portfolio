"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export function ProjectGallery({ children }: { children: ReactNode }) {
  const galleryRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    let previousWidth = 0;
    const positionGallery = () => {
      const width = gallery.clientWidth;
      if (width === previousWidth) return;
      previousWidth = width;

      const sonar = gallery.children[1];
      const swapbox = gallery.children[2];
      if (width < 1200 || !sonar || !swapbox) {
        gallery.scrollLeft = 0;
        return;
      }

      // Center the two middle cards while leaving both end cards reachable.
      const galleryBox = gallery.getBoundingClientRect();
      const middle =
        (sonar.getBoundingClientRect().left +
          swapbox.getBoundingClientRect().right) /
        2;
      gallery.scrollLeft += middle - (galleryBox.left + galleryBox.width / 2);
    };

    positionGallery();
    const observer = new ResizeObserver(positionGallery);
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={galleryRef}
      className="project-gallery"
      role="region"
      aria-label="Project gallery"
      tabIndex={0}
    >
      {children}
    </div>
  );
}
