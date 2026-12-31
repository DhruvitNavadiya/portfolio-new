import Link from "next/link";
import { getProject, PROJECTS } from "@/content/projects";
import { POSTS } from "@/content/posts";
import { Halftone } from "./work/Halftone";
import { PostList } from "./work/PostList";

const PICKS: [id: string, className: string][] = [
  ["rack-map", "md:col-span-12"],
  ["document-ai", "md:col-span-7"],
  ["ops-command-hub", "md:col-span-5 md:mt-28"],
  ["ai-returns-kiosks", "md:col-span-5"],
  ["ampere", "md:col-span-7 md:mt-16"],
];

export function SelectedWork() {
  return (
    <section id="projects" className="bg-black text-white px-5 md:px-10 py-24 md:py-36">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 mb-10 md:mb-16">
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tight">Selected work</h2>
          <Link href="/work" className="chip">See all {PROJECTS.length} projects</Link>
        </div>
        <ul className="grid md:grid-cols-12 gap-x-8 gap-y-14 md:gap-y-20">
          {PICKS.map(([id, className], i) => {
            const p = getProject(id)!;
            return (
              <li key={id} className={className}>
                <Link href={`/work/${id}`} className="group block">
                  <Halftone id={id} alt="" sizes={i ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1152px) 1152px, 100vw"} className={i ? "aspect-[16/10]" : "aspect-[16/10] md:aspect-[2/1]"} />
                  <div className={i ? "mt-5" : "mt-5 md:grid md:grid-cols-2 md:gap-10 md:items-baseline"}>
                    <h3 className="text-2xl md:text-4xl font-semibold tracking-tight group-hover:underline underline-offset-4 decoration-1">{p.title}</h3>
                    <p className="mt-2 text-lg text-white/70 max-w-[48ch]">{p.line}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function LatestPosts() {
  return (
    <section id="blog" className="bg-black text-white px-5 md:px-10 py-24 md:py-36">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 mb-10 md:mb-14">
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tight">From the blog</h2>
          <Link href="/blog" className="chip">All posts</Link>
        </div>
        <PostList heading="h3" posts={POSTS.slice(0, 3)} />
      </div>
    </section>
  );
}
