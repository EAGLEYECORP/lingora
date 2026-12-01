import Link from "next/link";
import type { Series } from "@/lib/types";
import PosterArt from "./PosterArt";

export default function SeriesCard({ series, badge, progress, subtitle, wide }: { series: Series; badge?: string; progress?: number; subtitle?: string; wide?: boolean }) {
  return (
    <Link href={`/series/${series.id}`} className={`card ${wide ? "card-wide" : ""}`}>
      <div className="card-poster">
        <PosterArt series={series} wide={wide} />
        {badge && <span className="chip chip-aurora badge-corner">{badge}</span>}
      </div>
      {progress !== undefined && (
        <div className="progress-bar" style={{ marginTop: 8 }}>
          <i style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
      )}
      <div className="card-title">{series.title}</div>
      <div className="card-meta">{subtitle ?? `${series.genres.join(" · ")} · ${series.levels}`}</div>
    </Link>
  );
}
