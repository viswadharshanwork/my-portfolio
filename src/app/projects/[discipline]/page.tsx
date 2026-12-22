import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DisciplineRoomClient } from "@/components/portfolio/DisciplineRoomClient";
import { DISCIPLINES, PROFILE } from "@/data/portfolio";

interface DisciplinePageProps {
  params: Promise<{ discipline: string }>;
}

export async function generateStaticParams() {
  return DISCIPLINES.map((d) => ({ discipline: d.id }));
}

export async function generateMetadata({
  params,
}: DisciplinePageProps): Promise<Metadata> {
  const { discipline: slug } = await params;
  const discipline = DISCIPLINES.find((d) => d.id === slug);
  if (!discipline) return { title: `Not Found — ${PROFILE.name}` };
  return {
    title: `${discipline.doorLabel} — ${PROFILE.name}`,
    description: discipline.tagline,
  };
}

export default async function DisciplinePage({ params }: DisciplinePageProps) {
  const { discipline: slug } = await params;
  const discipline = DISCIPLINES.find((d) => d.id === slug);
  if (!discipline) {
    notFound();
  }
  return <DisciplineRoomClient discipline={discipline} />;
}
