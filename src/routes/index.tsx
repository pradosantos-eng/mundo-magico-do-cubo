import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cubo Mágico" },
      { name: "description", content: "Tudo sobre o Cubo Mágico: história, técnicas e recordes." },
    ],
  }),
  component: Index,
});

// The site lives as a single standalone HTML file in public/cubo-magico.html.
function Index() {
  return (
    <iframe src="/cubo-magico.html" title="Cubo Mágico" className="fixed inset-0 h-full w-full border-0" />
  );
}
