import { CATALOG } from "@/lib/catalog";
import SeriesClient from "./SeriesClient";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATALOG.map((s) => ({ id: s.id }));
}

export default function SeriesPage() {
  return <SeriesClient />;
}
