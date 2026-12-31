import { basePath } from "./content";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-center gap-6 bg-court px-5 text-petal sm:px-16">
      <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
        This page doesn&apos;t exist.
      </h1>
      <a
        href={basePath || "/"}
        className="text-xl underline underline-offset-4"
      >
        Go to the homepage
      </a>
    </main>
  );
}
