import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import App from "../App";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DBbet script | Apple & Crash" },
      {
        name: "description",
        content:
          "DBbet script analytics terminal for Apple and Crash game predictions with real-time signal grids.",
      },
      { property: "og:title", content: "DBbet script | Apple & Crash" },
      {
        property: "og:description",
        content:
          "DBbet script analytics terminal for Apple and Crash game predictions with real-time signal grids.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ClientOnly>
      <App />
    </ClientOnly>
  );
}
