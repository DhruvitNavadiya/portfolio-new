import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AUTHOR, breadcrumbs, JsonLd, PageShell, SITE_URL } from "@/components/PageShell";
import { PostList } from "@/components/work/PostList";
import { formatDate, getPost, POSTS } from "@/content/posts";
import { getProject } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  const url = `/blog/${p.slug}`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { type: "article", publishedTime: p.date, authors: ["Dhruvit Navadiya"], title: p.title, description: p.description, url, images: [{ url: `/work/${p.project}/og.jpg`, width: 1200, height: 630 }] },
  };
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const project = getProject(p.project)!;
  const i = POSTS.indexOf(p);

  return (
    <PageShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: p.title,
            description: p.description,
            datePublished: p.date,
            author: AUTHOR,
            image: `${SITE_URL}/work/${p.project}/og.jpg`,
            mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
          },
          breadcrumbs(["Home", "/"], ["Blog", "/blog"], [p.title, `/blog/${p.slug}`]),
        ]}
      />
      <article className="max-w-4xl mx-auto">
        <header className="mb-12 md:mb-16">
          <Link href="/blog" className="inline-flex items-center min-h-11 text-white/70 hover:text-white underline underline-offset-4 mb-3">
            All posts
          </Link>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[0.98] text-balance">{p.title}</h1>
          <p className="mt-6 text-white/65">
            Dhruvit Navadiya, <time dateTime={p.date}>{formatDate(p.date)}</time>, {p.minutes} min read
          </p>
        </header>
        <div className="post">{p.body}</div>
        <p className="mt-14 text-lg">
          This comes from{" "}
          <Link href={`/work/${project.id}`} className="underline underline-offset-4 hover:text-white/70">
            {project.title}
          </Link>
          . If you have a similar problem,{" "}
          <Link href="/#contact" className="underline underline-offset-4 hover:text-white/70">
            tell me about it
          </Link>
          .
        </p>
      </article>
      <section className="mt-24 md:mt-32">
        <h2 className="section-title mb-8">More posts</h2>
        <PostList heading="h3" posts={[POSTS[(i + 1) % POSTS.length], POSTS[(i + 2) % POSTS.length]]} />
      </section>
    </PageShell>
  );
}
