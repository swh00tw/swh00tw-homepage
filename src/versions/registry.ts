// Newest first. The live version sits at "/", archived ones at "/<id>".
// See "Versions" in the README for how to archive one.
export const versions = [
  { id: "v1", path: "/", year: 2026, note: "Pixels you can draw on" },
  { id: "v0", path: "/v0", year: 2024, note: "Tabs, a grid and a blog" },
] as const;

export type VersionId = (typeof versions)[number]["id"];
