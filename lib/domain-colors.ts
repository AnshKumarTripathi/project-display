import type { ProjectDomain } from "./types/project";

export const DOMAIN_COLORS: Record<
  ProjectDomain,
  { gradient: string; text: string }
> = {
  "Web Dev": {
    gradient: "from-sky-100 to-sky-50",
    text: "text-sky-700",
  },
  AI: {
    gradient: "from-violet-100 to-violet-50",
    text: "text-violet-700",
  },
  "Game Dev": {
    gradient: "from-amber-100 to-amber-50",
    text: "text-amber-700",
  },
  Maker: {
    gradient: "from-emerald-100 to-emerald-50",
    text: "text-emerald-700",
  },
  "Mobile Development": {
    gradient: "from-pink-100 to-pink-50",
    text: "text-pink-700",
  },
};
