import { HomeShell } from "@/components/HomeShell";
import { getAllProjects } from "@/lib/projects";

export default function Home() {
  const projects = getAllProjects();

  return <HomeShell projects={projects} />;
}
