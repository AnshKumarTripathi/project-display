import type { ProjectDomain } from "./types/project";

export const DOMAIN_COLORS: Record<
  ProjectDomain,
  { stripe: string; gradient: string; text: string }
> = {
  "Web Dev": {
    stripe: "#0EA5E9",
    gradient: "from-sky-100 to-sky-50",
    text: "text-sky-700",
  },
  AI: {
    stripe: "#7C3AED",
    gradient: "from-violet-100 to-violet-50",
    text: "text-violet-700",
  },
  "Game Dev": {
    stripe: "#D97706",
    gradient: "from-amber-100 to-amber-50",
    text: "text-amber-700",
  },
  Maker: {
    stripe: "#059669",
    gradient: "from-emerald-100 to-emerald-50",
    text: "text-emerald-700",
  },
};
