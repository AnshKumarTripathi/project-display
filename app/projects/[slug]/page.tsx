import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import { DOMAIN_COLORS } from "@/lib/domain-colors";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.title} — Ansh Kumar Tripathi`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const colors = DOMAIN_COLORS[project.domain];
  const linkEntries = [
    { key: "live", label: "Live demo", href: project.links.live },
    { key: "code", label: "Source code", href: project.links.code },
    { key: "video", label: "Watch video", href: project.links.video },
  ].filter((entry) => Boolean(entry.href));

  return (
    <div className="min-h-full">
      <header className="border-b border-border bg-surface/60">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-6">
          <Link
            href="/"
            className="text-sm font-medium text-accent transition-colors hover:underline"
          >
            ← Back to all projects
          </Link>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${colors.text} bg-gradient-to-r ${colors.gradient}`}
          >
            {project.domain}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        <article>
          <ProjectThumbnail
            project={project}
            className="aspect-[16/10] w-full rounded-2xl"
            priority
            sizes="(max-width: 896px) 100vw, 896px"
          />

          <div className="mt-8 space-y-6">
            <div>
              <p className="text-sm text-muted">
                {project.category} · {project.difficulty} ·{" "}
                {new Date(project.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl font-semibold text-foreground md:text-4xl">
                {project.title}
              </h1>
            </div>

            <p className="text-base leading-relaxed text-foreground/90">
              {project.description}
            </p>

            <div>
              <h2 className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">
                Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {linkEntries.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-2">
                {linkEntries.map((entry) => (
                  <a
                    key={entry.key}
                    href={entry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      entry.key === "live"
                        ? "rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                        : "rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
                    }
                  >
                    {entry.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </article>
      </main>
    </div>
  );
}
