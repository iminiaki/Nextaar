import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lastaar",
    short_name: "Lastaar",
    description: "Web design, development, SEO and ad campaigns in English, Persian and Arabic.",
    start_url: "/",
    display: "browser",
    background_color: "#070718",
    theme_color: "#a30098",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/lastaar-logo.png", sizes: "512x512", type: "image/png" },
    ],
  }
}
