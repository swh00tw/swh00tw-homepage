import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/(v1)/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "var(--page)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        rule: "var(--rule)",
        link: "var(--link)",
        court: "#0e5a3c",
        petal: "#f9c6d3",
        sun: "#ffd23f",
      },
    },
  },
};

export default config;
