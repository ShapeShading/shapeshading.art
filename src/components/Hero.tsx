import { projects } from "../data/projects";
import { useLang } from "../i18n/LangContext";
import { ui } from "../i18n/ui";

const TOTAL_VIDEOS = projects.reduce((s, p) => s + p.videos.length, 0);

export default function Hero() {
  const { lang } = useLang();
  const t = ui[lang];
  const isZh = lang === "zh";
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-8 pt-16 overflow-hidden"
    >
      {/* Background orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl animate-float pointer-events-none"
        style={{
          background: "radial-gradient(circle, #7c6cf5 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-5 blur-3xl animate-float-slow pointer-events-none"
        style={{
          background: "radial-gradient(circle, #38bdf8 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full opacity-4 blur-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, #c084fc 0%, transparent 60%)",
        }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-300 text-sm mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          {t.badge}
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-none tracking-tight">
          {isZh ? (
            <>
              <span className="block text-white">形影</span>
              <span className="block gradient-text">ShapeShading</span>
            </>
          ) : (
            <>
              <span className="block text-white">Shape</span>
              <span className="block gradient-text">Shading</span>
            </>
          )}
        </h1>

        <p className="text-xl md:text-2xl text-slate-400 mb-4 font-light leading-relaxed">
          {t.heroSub}
        </p>
        <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto mb-8 leading-relaxed">
          {t.heroDesc}
        </p>

        {/* Controller tip */}
        <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl border border-sky-500/15 bg-sky-500/5 text-sky-300/80 text-sm mb-12 max-w-lg mx-auto">
          <svg
            className="w-5 h-5 shrink-0 text-sky-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 12h.01M10 9h.01M10 15h.01M14 12h.01M17 9v6M19.5 12h-3M4.5 9v6"
            />
          </svg>
          <span>{t.controllerTip}</span>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {[
            { value: "3", label: t.statsApps },
            { value: `${TOTAL_VIDEOS}+`, label: t.statsDemos },
            { value: "∞", label: t.statsMath },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-bold gradient-text">{value}</div>
              <div className="text-sm text-slate-500 mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          {projects.map((p, i) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 border hover:scale-105"
              style={{
                borderColor: `${p.accentColor}40`,
                color: p.accentColor,
                background: `${p.accentColor}0d`,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = `${p.accentColor}1a`;
                el.style.borderColor = `${p.accentColor}80`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = `${p.accentColor}0d`;
                el.style.borderColor = `${p.accentColor}40`;
              }}
            >
              0{i + 1} — {isZh ? (p.nameZh ?? p.name) : p.name}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600">
        <span className="text-xs tracking-widest uppercase">{t.explore}</span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-600 to-transparent" />
      </div>
    </section>
  );
}
