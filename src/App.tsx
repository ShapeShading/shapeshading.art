import { Helmet } from "react-helmet-async";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import ProjectSection from "./components/ProjectSection";
import Footer from "./components/Footer";
import { projects } from "./data/projects";

export default function App() {
  return (
    <>
      <Helmet>
        <title>ShapeShading — Immersive visionOS Experiences</title>
        <meta
          name="description"
          content="ShapeShading crafts open-source visionOS apps for Apple Vision Pro — exploring attractors, Möbius transformations, Hopf fibrations, ray marching, and spatial games. Source available on GitHub."
        />
        <meta
          name="keywords"
          content="visionOS, Apple Vision Pro, spatial computing, LowLevelMesh, ray marching, Möbius transformation, Hopf fibration, open source, immersive"
        />
        <link rel="canonical" href="https://shapeshading.art" />

        {/* Open Graph */}
        <meta property="og:site_name" content="ShapeShading" />
        <meta
          property="og:title"
          content="ShapeShading — Immersive visionOS Experiences"
        />
        <meta
          property="og:description"
          content="Open-source visionOS apps exploring the intersection of mathematics and spatial computing."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://shapeshading.art" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="ShapeShading — Immersive visionOS Experiences"
        />
        <meta
          name="twitter:description"
          content="Open-source visionOS apps exploring attractors, Möbius transforms, ray marching and more."
        />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "ShapeShading",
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
