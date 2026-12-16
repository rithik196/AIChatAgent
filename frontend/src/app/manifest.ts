import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/customer_agent/",
    name: "Finance Agent",
    short_name: "Finance Agent",
    description: "Agentic Customer Journey",
    start_url: "/customer_agent/login",
    scope: "/customer_agent/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      {
        src: "/customer_agent/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/customer_agent/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}