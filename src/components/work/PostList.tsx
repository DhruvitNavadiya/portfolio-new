import Link from "next/link";
import { formatDate, type Post } from "@/content/posts";
import { Halftone } from "./Halftone";

export function PostList({ posts, heading: H = "h2" }: { posts: Post[]; heading?: "h2" | "h3" }) {
  return (
    <ul className="border-t border-white/25">
      {posts.map((p) => (
        <li key={p.slug} className="border-b border-white/25">
          <Link href={`/blog/${p.slug}`} className="group grid sm:grid-cols-[1fr_12rem] md:grid-cols-[1fr_17rem] gap-x-10 gap-y-5 py-7 md:py-9 items-center">
            <span className="block">
              <H className="text-2xl md:text-4xl font-semibold tracking-tight leading-[1.08] text-balance group-hover:underline underline-offset-4 decoration-1">{p.title}</H>
              <span className="block mt-3 text-white/70 max-w-[58ch]">{p.description}</span>
              <span className="block mt-3 text-[0.9375rem] text-white/65">
                <time dateTime={p.date}>{formatDate(p.date)}</time>, {p.minutes} min read
              </span>
            </span>
            <Halftone id={p.project} alt="" sizes="272px" className="aspect-[16/10] max-sm:hidden" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
