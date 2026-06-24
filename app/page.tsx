import { FooterFloating } from "@/components/FooterFloating";
import { NavbarFloating } from "@/components/NavbarFloating";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { getAllProjects } from "@/lib/projects";

export default function Home() {
  const projects = getAllProjects();

  return (
    <div className="relative h-dvh overflow-hidden bg-background">
      <NavbarFloating />
      <ProjectShowcase projects={projects} />
      <FooterFloating />
    </div>
  );
}
