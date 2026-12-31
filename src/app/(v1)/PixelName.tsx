"use client";

import { useEffect, useRef, useState } from "react";

const COLS = 22;
const ROWS = 8;

// The same letterforms v0 drew into its background grid.
const LETTERS = [
  "###.###.###.#..#.#.#",
  "#...#.#.#.#.#..#.#.#",
  "##..###.#.#.##.#.##.",
  "#...##..###.#.##.#.#",
  "#...#.#.#.#.#..#.#.#",
  "#...#.#.###.#..#.#.#",
];

const NAME = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = (i % COLS) - 1;
  const y = Math.floor(i / COLS) - 1;
  return LETTERS[y]?.[x] === "#";
});

export function PixelName() {
  const [cells, setCells] = useState(NAME);
  // What the current mouse drag paints; null when no drag is in progress.
  const brush = useRef<boolean | null>(null);
  const pointerType = useRef("mouse");

  useEffect(() => {
    const stop = () => {
      brush.current = null;
    };
    window.addEventListener("pointerup", stop);
    window.addEventListener("blur", stop);
    return () => {
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("blur", stop);
    };
  }, []);

  const paint = (index: number, on: boolean) =>
    setCells((prev) => prev.map((cell, i) => (i === index ? on : cell)));

  return (
    <div className="relative mx-auto max-w-[1440px]">
      <svg
        viewBox={`0 0 ${COLS} ${ROWS}`}
        className="block w-full cursor-crosshair select-none"
        aria-hidden="true"
      >
        {cells.map((on, i) => (
          <rect
            key={i}
            className="cell"
            data-on={on}
            x={(i % COLS) + 0.03}
            y={Math.floor(i / COLS) + 0.03}
            width={0.94}
            height={0.94}
            onPointerDown={(e) => {
              pointerType.current = e.pointerType;
              // Touch waits for a click, so scrolling past doesn't draw.
              if (e.pointerType === "touch" || e.button !== 0) return;
              e.preventDefault();
              brush.current = !on;
              paint(i, !on);
            }}
            onPointerEnter={() => {
              if (brush.current !== null) paint(i, brush.current);
            }}
            onClick={() => {
              if (pointerType.current === "touch") paint(i, !on);
            }}
          />
        ))}
      </svg>
      {cells.some((on, i) => on !== NAME[i]) ? (
        <button
          type="button"
          onClick={() => setCells(NAME)}
          className="absolute bottom-2 right-4 rounded bg-court px-3 py-2 text-petal underline underline-offset-4 sm:right-8"
        >
          Reset
        </button>
      ) : null}
    </div>
  );
}
