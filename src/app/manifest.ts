import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.shortName,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F6F2EA",
    theme_color: "#0F1D2B",
    icons: [
      {
        src: "/images/logo.webp",
        sizes: "512x512",
        type: "image/webp",
      },
    ],
  };
}
