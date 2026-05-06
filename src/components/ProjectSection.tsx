import { type AppProject } from "../data/projects";
import BilibiliEmbed from "./BilibiliEmbed";
import { useLang } from "../i18n/LangContext";
import { ui } from "../i18n/ui";

interface ProjectSectionProps {
  project: AppProject;
  index: number;
}

const tagColors: Record<string, string> = {
  LowLevelMesh: "bg-violet-500/10 text-violet-300 border-violet-500/20",
  Compositor: "bg-purple-500/10 text-purple-300 border-purple-500/20",
  RayMarching: "bg-sky-500/10 text-sky-300 border-sky-500/20",
};

export default function ProjectSection({
  project,
  index,
}: ProjectSectionProps) {
  const { lang } = useLang();
  const t = ui[lang];
  const isZh = lang === "zh";
  const isEven = index % 2 === 0;

  return (
    <section
      id={project.id}
      className="relative py-24 px-4 md:px-8 overflow-hidden"
    >
      {/* Background glow blob */}
      <div
        className="absolute pointer-events-none opacity-10 blur-3xl rounded-full w-96 h-96 animate-float-slow"
        style={{
          background: `radial-gradient(circle, ${project.accentColor} 0%, transparent 70%)`,
          top: isEven ? "-4rem" : "auto",
          bottom: isEven ? "auto" : "-4rem",
          left: isEven ? "-4rem" : "auto",
          right: isEven ? "auto" : "-4rem",
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full border ${tagColors[project.tag] ?? "bg-slate-800 text-slate-300 border-slate-700"}`}
            >
              {project.tag}
            </span>
            <span className="text-xs text-slate-500 font-mono">
              0{index + 1}
            </span>
          </div>

          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: project.accentColor }}
          >
            {isZh ? (project.nameZh ?? project.name) : project.name}
          </h2>
          <p className="text-xl text-slate-300 mb-3 font-light">
            {isZh ? (project.taglineZh ?? project.tagline) : project.tagline}
          </p>
          <p className="text-slate-400 max-w-2xl leading-relaxed">
            {isZh ? (project.descriptionZh ?? project.description) : project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 border border-[var(--color-border)] bg-[var(--color-surface-2)] hover:bg-[var(--color-surface)] hover:border-slate-600 text-slate-300 hover:text-white"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              {t.viewSource}
            </a>
          </div>
        </div>

        {/* Video grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.videos.map((video) => (
            <BilibiliEmbed
              key={video.bvid}
              bvid={video.bvid}
              title={isZh ? (video.titleZh ?? video.title) : video.title}
            />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="mt-24 h-px max-w-7xl mx-auto bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent" />
    </section>
  );
}
