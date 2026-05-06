import { projects } from "../data/projects";
import { useLang } from "../i18n/LangContext";
import { ui } from "../i18n/ui";

export default function Nav() {
  const { lang, setLang } = useLang();
  const t = ui[lang];
  const isZh = lang === "zh";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-bg)]/80 backdrop-blur-xl border-b border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-sky-500 flex items-center justify-center">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <polygon
                points="8,1 15,5 15,11 8,15 1,11 1,5"
                fill="white"
                opacity="0.9"
              />
              <polygon
                points="8,4 12,6.5 12,9.5 8,12 4,9.5 4,6.5"
                fill="none"
                stroke="rgba(0,0,0,0.3)"
                strokeWidth="0.5"
              />
            </svg>
          </div>
          <span className="font-bold text-white tracking-tight">
            {isZh ? "形影" : "ShapeShading"}
          </span>
        </a>

        {/* Links */}
        <div className="hidden md:flex items-center gap-1">
          {projects.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="px-3 py-1.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-all duration-150"
            >
              {isZh ? (p.nameZh ?? p.name) : p.name}
            </a>
          ))}
        </div>

        {/* Right side: lang toggle + GitHub */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(isZh ? "en" : "zh")}
            className="px-3 py-1 rounded-lg text-xs font-medium border border-[var(--color-border)] text-slate-400 hover:text-white hover:border-slate-500 transition-all duration-150"
            aria-label="Switch language"
          >
            {t.switchLang}
          </button>

          <a
            href="https://github.com/ShapeShading"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
            aria-label="ShapeShading on GitHub"
          >
            <svg
              className="w-5 h-5"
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
            <span className="hidden sm:inline">{t.github}</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
