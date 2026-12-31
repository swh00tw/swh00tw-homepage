import { notFound } from "next/navigation";

// With several root layouts Next has no single not-found page, so unmatched
// URLs are caught here and rendered with the live version's one.
export default function Missing() {
  notFound();
}
