import { Helmet } from "react-helmet-async";
import { useLang } from "./i18n/LangContext";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import ProjectSection from "./components/ProjectSection";
import Footer from "./components/Footer";
import { projects } from "./data/projects";

export default function App() {
  const { lang } = useLang();
  const isZh = lang === "zh";

  const title = isZh
    ? "形影 ShapeShading — 沉浸式 visionOS 体验"
    : "ShapeShading — Immersive visionOS Experiences";
  const description = isZh
    ? "形影 ShapeShading 提供开源 visionOS 应用，探索吸引子、莫比乌斯变换、Hopf 纤维化、光线行进与空间游戏。源码发布于 GitHub，可自行安装。"
    : "ShapeShading crafts open-source visionOS apps for Apple Vision Pro — exploring attractors, Möbius transformations, Hopf fibrations, ray marching, and spatial games. Source available on GitHub.";

  return (
    <>
      <Helmet>
        <html lang={lang} />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="visionOS, Apple Vision Pro, spatial computing, LowLevelMesh, ray marching, Möbius transformation, Hopf fibration, open source, immersive, 形影, 吸引子, 莫比乌斯变换"
        />
        <link rel="canonical" href="https://shapeshading.art" />

        {/* Open Graph */}
        <meta property="og:site_name" content="ShapeShading" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://shapeshading.art" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "ShapeShading",
            alternateName: "形影",
            url: "https://shapeshading.art",
            description:
              "Open-source visionOS applications for Apple Vision Pro exploring mathematical visualization and spatial computing.",
            author: {
              "@type": "Organization",
              name: "ShapeShading",
              url: "https://github.com/ShapeShading",
            },
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-[var(--color-bg)]">
        <Nav />
        <main>
          <Hero />
          {projects.map((project, index) => (
            <ProjectSection key={project.id} project={project} index={index} />
          ))}
        </main>
        <Footer />
      </div>
    </>
  );
}
