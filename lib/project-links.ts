import type { ProjectLinks } from "@/lib/types/project";

export function getProjectLinkEntries(links: ProjectLinks) {
  return [
    { key: "live", label: "Live demo", href: links.live },
    { key: "productHunt", label: "Product Hunt", href: links.productHunt },
    { key: "code", label: "Source code", href: links.code },
    { key: "video", label: "Watch video", href: links.video },
  ].filter((entry) => Boolean(entry.href));
}
