"use client";

import { useEffect, useRef } from "react";
import { versions, type VersionId } from "./registry";
import styles from "./VersionSwitcher.module.css";

/**
 * Shared by every version, so it only relies on its own CSS module and
 * inherits font and color from whichever footer it sits in.
 */
export function VersionSwitcher({ current }: { current: VersionId }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => ref.current?.removeAttribute("open");
    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !ref.current?.open) return;
      close();
      ref.current.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details ref={ref} className={styles.root}>
      <summary
        className={styles.trigger}
        aria-label={`Site version ${current}, switch version`}
      >
        {current}
      </summary>
      <ul className={styles.menu}>
        {versions.map((v) => (
          <li key={v.id}>
            {/* Plain anchor: versions have separate root layouts and CSS, so
                moving between them must be a full page load. */}
            <a
              href={v.path}
              className={styles.item}
              aria-current={v.id === current ? "true" : undefined}
            >
              <span className={styles.id}>{v.id}</span>
              <span>{v.note}</span>
              <span className={styles.year}>{v.year}</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
