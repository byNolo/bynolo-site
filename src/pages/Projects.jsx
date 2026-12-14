import { useEffect, useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import Section from "../components/Section";
import { EmptyState, InterfacePreview, Pill, ProjectLinks, ShowcaseCard } from "../components/ui";
import apiClient from "../services/api";

function imageFor(project) {
  return project?.screenshot_url || project?.showcase_image_url || null;
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await apiClient.getProjects();
        setProjects(response.projects || []);
      } catch (err) {
        console.error("Failed to fetch projects:", err);
        setError("Project data is temporarily unavailable.");
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const leadProject = projects[0];
  const leadHref = leadProject?.live_url || leadProject?.github_url || null;

  return (
    <PageShell dense>
      <section className="px-5 pb-4 pt-28 sm:px-8 sm:pb-6 sm:pt-32 lg:px-12 lg:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-green-300">Projects</p>
          <h1 className="mt-4 text-5xl font-semibold leading-[0.98] text-white sm:text-6xl lg:text-7xl">Built to be used.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
            byNolo work usually starts as a real itch: a shared login system, a voting ritual, a better hub, or a playful tool that deserves to become usable.
          </p>
        </div>
      </section>

      <Section>
        {loading ? (
          <div className="flex items-center gap-3 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 text-zinc-300">
            <Loader2 className="h-5 w-5 animate-spin text-green-300" aria-hidden="true" /> Loading project index...
          </div>
        ) : (
          <>
            {error && <div className="mb-6 rounded-2xl border border-yellow-300/20 bg-yellow-300/10 p-4 text-sm text-yellow-100">{error}</div>}

            {projects.length === 0 ? (
              <EmptyState title="No projects found" copy="There is no featured work to show right now." />
            ) : (
              <>
                <div className="mb-12 grid gap-6 rounded-[2rem] border border-white/10 bg-zinc-950/70 p-4 shadow-2xl shadow-black/25 backdrop-blur sm:p-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-8">
                  {leadHref ? (
                    <a
                      href={leadHref}
                      target={leadHref.startsWith("http") ? "_blank" : undefined}
                      rel={leadHref.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group block aspect-[16/10] overflow-hidden rounded-[1.25rem] border border-white/10 bg-zinc-900"
                    >
                      <InterfacePreview image={imageFor(leadProject)} title={leadProject.title} priority />
                    </a>
                  ) : (
                    <div className="aspect-[16/10] overflow-hidden rounded-[1.25rem] border border-white/10 bg-zinc-900">
                      <InterfacePreview image={imageFor(leadProject)} title={leadProject.title} priority />
                    </div>
                  )}
                  <div className="px-2 py-2 sm:px-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-green-300">Featured build</p>
                      {leadProject.kicker && <Pill>{leadProject.kicker}</Pill>}
                      {leadProject.status && (
                        <Pill tone={leadProject.status === "Live" || leadProject.status === "Active" ? "live" : "muted"}>
                          {leadProject.status}
                        </Pill>
                      )}
                    </div>
                    <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">{leadProject.title}</h2>
                    <p className="mt-4 text-base leading-7 text-zinc-300">{leadProject.description}</p>
                    {leadProject.tech_stack?.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {leadProject.tech_stack.slice(0, 5).map((tag) => (
                          <span key={tag} className="rounded-full bg-white/[0.04] px-3 py-1 text-xs text-zinc-400">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <ProjectLinks github={leadProject.github_url} live={leadProject.live_url} />
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {projects.slice(1).map((project) => (
                    <ShowcaseCard
                      key={project.id || project.title}
                      item={project}
                      href={project.live_url || project.github_url}
                      image={imageFor(project)}
                      kicker={project.kicker}
                      impact={project.impact}
                      tags={project.tech_stack}
                      status={project.status}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </Section>

      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[2rem] border border-white/10 bg-zinc-950/70 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-green-300">Looking for an app?</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Find apps and services in the hub.</h2>
          </div>
          <Link to="/hub" className="inline-flex items-center justify-center gap-2 rounded-full bg-green-400 px-5 py-3 text-sm font-semibold text-[#041008] transition hover:bg-green-300">
            Open the hub <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
