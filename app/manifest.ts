import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Emily Chan-Sato",
    short_name: "ECS",
    start_url: "/",
    display: "standalone",
    background_color: "#f3ebe6",
    theme_color: "#590d2a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
