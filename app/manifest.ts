import type { MetadataRoute } from "next";

export const dynamic = "force-static";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lingora",
    short_name: "Lingora",
    description: "Learn any language by living inside stories.",
    start_url: `${base}/`,
    scope: `${base}/`,
    display: "standalone",
    background_color: "#07070a",
    theme_color: "#07070a",
    orientation: "any",
    icons: [{ src: `${base}/icon.svg`, sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
