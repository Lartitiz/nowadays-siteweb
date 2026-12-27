import { createFileRoute, redirect } from "@tanstack/react-router";

// Le modèle de plan de com' est une fonctionnalité de L'Assistant Com' : l'adresse mène
// directement à l'application.
export const Route = createFileRoute("/plan-communication")({
  beforeLoad: () => {
    throw redirect({ href: "https://nowadays-assistant.fr" });
  },
});
