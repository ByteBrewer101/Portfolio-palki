import { notFound } from "next/navigation";
import ProjectDetailClient from "./ProjectDetailClient";
import data from "@/data/projects.json";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return data.projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const project = data.projects.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: `${project.title} — Palki Sharma`,
    description: project.shortDesc,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = data.projects.find((p) => p.id === id);
  if (!project) notFound();

  const allProjects = data.projects;
  const currentIndex = allProjects.findIndex((p) => p.id === id);
  const prevProject = allProjects[currentIndex - 1] ?? null;
  const nextProject = allProjects[currentIndex + 1] ?? null;

  return (
    <ProjectDetailClient
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
