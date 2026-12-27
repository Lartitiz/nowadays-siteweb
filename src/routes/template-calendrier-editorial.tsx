import { createFileRoute, redirect } from "@tanstack/react-router";

// Le calendrier éditorial est une fonctionnalité de L'Assistant Com' : l'adresse mène
// directement à l'application.
export const Route = createFileRoute("/template-calendrier-editorial")({
  beforeLoad: () => {
    throw redirect({ href: "https://nowadays-assistant.fr" });
  },
});
