import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PostList } from "@/components/work/PostList";
import { POSTS } from "@/content/posts";

const description = "Notes by Dhruvit Navadiya on building AI and warehouse software that people can rely on, with small demos you can try.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog by Dhruvit Navadiya", description, url: "/blog", images: ["/work/document-ai/og.jpg"] },
};

export default function BlogPage() {
  return (
    <PageShell>
      <h1 className="page-title">Blog</h1>
      <p className="page-intro mb-12 md:mb-16">What I learned building these systems. Some posts have a small demo you can play with.</p>
      <PostList posts={POSTS} />
    </PageShell>
  );
}
