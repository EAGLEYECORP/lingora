import { CATALOG } from "@/lib/catalog";
import WatchClient from "./WatchClient";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATALOG.flatMap((s) => s.episodes.map((_, i) => ({ id: s.id, ep: String(i + 1) })));
}

export default function WatchPage() {
  return <WatchClient />;
}
