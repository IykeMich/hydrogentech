import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hydrogen Technologies",
    short_name: "Hydrogen",
    description:
      "An engineering practice for organisations operating at the edges of complexity.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf9",
    theme_color: "#0a0a0b",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
