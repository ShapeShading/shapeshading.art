interface BilibiliEmbedProps {
  bvid: string;
  title: string;
}

export default function BilibiliEmbed({ bvid, title }: BilibiliEmbedProps) {
  const src = `//player.bilibili.com/player.html?bvid=${bvid}&page=1&high_quality=1&autoplay=0&danmaku=0`;

  return (
    <div className="video-card rounded-2xl overflow-hidden bg-[var(--color-surface-2)] border border-[var(--color-border)]">
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 w-full h-full"
          scrolling="no"
          frameBorder="0"
          allowFullScreen
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          loading="lazy"
        />
      </div>
      <div className="px-4 py-3">
        <p className="text-sm text-slate-400 font-medium truncate">{title}</p>
      </div>
    </div>
  );
}
