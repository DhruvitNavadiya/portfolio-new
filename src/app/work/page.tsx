import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { WorkGrid } from "@/components/work/WorkGrid";
import { PROJECTS } from "@/content/projects";

const description = `${PROJECTS.length} projects by Dhruvit Navadiya: warehouse software, document AI, support tools, and image and video generation.`;

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/work" },
  openGraph: { title: "Work by Dhruvit Navadiya", description, url: "/work", images: ["/work/rack-map/og.jpg"] },
};

export default function WorkPage() {
  return (
    <PageShell>
      <h1 className="page-title">Work</h1>
      <p className="page-intro mb-12 md:mb-16">
        {PROJECTS.length} projects, from a warehouse you can walk through on screen to a bot that knows when to stop talking.
      </p>
      <WorkGrid items={PROJECTS.map(({ id, title, line, area }) => ({ id, title, line, area }))} />
    </PageShell>
  );
}
