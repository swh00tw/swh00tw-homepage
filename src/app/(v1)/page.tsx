import Image from "next/image";
import { VersionSwitcher } from "@/versions/VersionSwitcher";
import {
  education,
  email,
  experience,
  links,
  projects,
  resume,
} from "./content";
import { PixelName } from "./PixelName";

const linkClass =
  "text-link underline decoration-1 underline-offset-4 hover:decoration-2";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="grid gap-x-8 gap-y-6 border-t border-rule py-12 md:grid-cols-4 md:py-16"
    >
      <h2 className="text-2xl font-semibold leading-tight">{title}</h2>
      <div className="md:col-span-3">{children}</div>
    </section>
  );
}

function Timeline({
  items,
}: {
  items: { org: string; role: string; time: string; description?: string }[];
}) {
  return (
    <ul className="space-y-8">
      {items.map((item) => (
        <li key={item.org} className="max-w-[62ch]">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-xl font-semibold leading-snug">{item.org}</h3>
            <span className="shrink-0 tabular-nums text-muted">
              {item.time}
            </span>
          </div>
          <p className="text-muted">{item.role}</p>
          {item.description ? <p className="mt-2">{item.description}</p> : null}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const [featured, ...others] = projects;

  return (
    <>
      <header className="overflow-hidden bg-court text-petal">
        <nav
          aria-label="Elsewhere"
          className="mx-auto flex max-w-6xl flex-wrap gap-x-6 px-5 pt-3 sm:px-8"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <PixelName />
      </header>

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="py-12 md:py-20">
          <h1 className="max-w-[22ch] text-balance text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
            Frank Hsu is a full-stack developer from Taiwan, based in New York.
          </h1>
          <p className="mt-6 max-w-[56ch] text-xl leading-relaxed">
            I like web development, design engineering and blockchain
            technology. Write to me at{" "}
            <a href={`mailto:${email}`} className={linkClass}>
              {email}
            </a>{" "}
            or read{" "}
            <a href={resume} className={linkClass}>
              my resume
            </a>
            .
          </p>
        </div>

        <Section id="projects" title="Projects">
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
            <Project project={featured} featured />
            {others.map((project) => (
              <Project key={project.name} project={project} />
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <Timeline items={experience} />
        </Section>

        <Section id="education" title="Education">
          <Timeline items={education} />
        </Section>
      </main>

      <footer className="mx-auto flex max-w-6xl items-center justify-between px-5 pb-8 pt-4 text-base text-muted sm:px-8">
        <span>© {new Date().getFullYear()} Shu-Wei Hsu</span>
        <VersionSwitcher current="v1" />
      </footer>
    </>
  );
}

function Project({
  project,
  featured = false,
}: {
  project: (typeof projects)[number];
  featured?: boolean;
}) {
  return (
    <article className={featured ? "sm:col-span-2" : undefined}>
      <Image
        src={project.image}
        alt=""
        width={800}
        height={445}
        sizes={
          featured
            ? "(min-width: 768px) 830px, 100vw"
            : "(min-width: 640px) 400px, 100vw"
        }
        className="w-full rounded-lg"
      />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-semibold leading-snug">
          <a href={project.href} className={linkClass}>
            {project.name}
          </a>
        </h3>
        <span className="tabular-nums text-muted">{project.year}</span>
      </div>
      <p className="mt-2 max-w-[62ch]">{project.description}</p>
      {project.source ? (
        <a
          href={project.source}
          aria-label={`${project.name} source code`}
          className={`${linkClass} mt-2 inline-block`}
        >
          Source code
        </a>
      ) : null}
    </article>
  );
}
