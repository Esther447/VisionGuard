import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { themeColors } from "@/lib/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: themeColors.light,
    theme_color: themeColors.dark,
    icons: [{ src: "/brand/visionguard-icon.png", sizes: "512x512", type: "image/png" }],
  };
}
