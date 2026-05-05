export default function Footer() {
  return (
    <footer className="py-16 px-4 md:px-8 text-center border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <span className="text-2xl font-bold gradient-text">ShapeShading</span>
        </div>
        <p className="text-slate-500 text-sm max-w-md mx-auto mb-6 leading-relaxed">
          Open-source visionOS experiments. Not affiliated with Apple Inc. All
          apps are provided as source code for personal sideloading only.
        </p>
        <div className="flex justify-center gap-6 text-sm text-slate-600">
          <a
            href="https://github.com/ShapeShading"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-300 transition-colors"
          >
            GitHub
          </a>
          <span>·</span>
          <span>visionOS · Apple Vision Pro</span>
        </div>
        <p className="mt-8 text-xs text-slate-700">
          © {new Date().getFullYear()} ShapeShading. Open source under MIT
          License.
        </p>
      </div>
    </footer>
  );
}
