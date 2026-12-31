import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DEMOS } from "@/components/demos";
import { AUTHOR, breadcrumbs, JsonLd, PageShell, SITE_URL } from "@/components/PageShell";
import { Halftone } from "@/components/work/Halftone";
import { POSTS } from "@/content/posts";
import { gallery, getProject, PROJECTS } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const url = `/work/${p.id}`;
  return {
    title: `${p.title} case study`,
    description: p.line,
    alternates: { canonical: url },
    openGraph: { type: "article", title: p.title, description: p.line, url, images: [{ url: `/work/${p.id}/og.jpg`, width: 1200, height: 630 }] },
  };
}

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const Demo = p.demo && DEMOS[p.demo];
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  const posts = POSTS.filter((post) => post.project === p.id);

  return (
    <PageShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.title,
            description: p.line,
            url: `${SITE_URL}/work/${p.id}`,
            image: `${SITE_URL}/work/${p.id}/og.jpg`,
            keywords: p.stack.join(", "),
            creator: p.company
              ? [AUTHOR, { "@type": "Organization", name: "Operance Labs", url: "https://www.operancelabs.com" }]
              : AUTHOR,
          },
          breadcrumbs(["Home", "/"], ["Work", "/work"], [p.title, `/work/${p.id}`]),
        ]}
      />

      <article>
        <header className="mb-10 md:mb-14">
          <Link href="/work" className="inline-flex items-center min-h-11 text-white/70 hover:text-white underline underline-offset-4 mb-3">
            All work
          </Link>
          <h1 className="page-title">{p.title}</h1>
          <p className="page-intro">{p.line}</p>
        </header>

        <Halftone id={p.id} alt={`${p.title}, cover image`} sizes="(min-width: 1152px) 1152px, 100vw" develop className="aspect-[16/10]" />

        <div className="mt-14 md:mt-20 grid lg:grid-cols-[17rem_1fr] gap-x-16 gap-y-12">
          <dl className="self-start lg:sticky lg:top-28 space-y-5 text-[0.9375rem]">
            {p.company && (
              <div>
                <dt className="text-white/65">Built with</dt>
                <dd>
                  <a href={`https://www.operancelabs.com/work/${p.company}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white/70">
                    Operance Labs
                  </a>
                  , the company I run with Harshil Lakhani
                </dd>
              </div>
            )}
            <div>
              <dt className="text-white/65">Made with</dt>
              <dd>{p.stack.join(", ")}</dd>
            </div>
            {p.facts?.map(([k, v]) => (
              <div key={k}>
                <dt className="text-white/65">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            {p.upwork && (
              <div>
                <dt className="text-white/65">Listed on</dt>
                <dd>
                  <a href={p.upwork} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white/70">
                    My Upwork profile
                  </a>
                </dd>
              </div>
            )}
          </dl>

          <div className="space-y-14 md:space-y-20">
            <section className="space-y-6 text-lg md:text-xl leading-relaxed text-white/80 max-w-[44rem]">
              <h2 className="sr-only">Problem and approach</h2>
              <p>{p.problem}</p>
              <p>{p.built}</p>
            </section>

            <section>
              <h2 className="section-title mb-8">What it does</h2>
              <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
                {p.parts.map(([title, text]) => (
                  <div key={title}>
                    <h3 className="text-lg font-semibold mb-1.5">{title}</h3>
                    <p className="text-white/70 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {p.film && (
          <figure className="mt-16 md:mt-24">
            <video controls preload="none" playsInline poster={`/work/${p.id}/cover.webp`} className="w-full aspect-video bg-black">
              <source src={`/work/${p.id}/film.mp4`} type="video/mp4" />
            </video>
            <figcaption className="mt-3 text-white/65">The film, one minute long: the hall from above, a search, and a walk between the racks.</figcaption>
          </figure>
        )}

        {p.hard && (
          <section className="mt-16 md:mt-24 bg-white text-black p-6 md:p-14 grid lg:grid-cols-2 gap-x-14 gap-y-5">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02] text-balance">{p.hard[0]}</h2>
            <p className="text-lg md:text-xl leading-relaxed text-black/80 self-end">{p.hard[1]}</p>
          </section>
        )}

        {Demo && (
          <section className="mt-16 md:mt-24">
            <h2 className="section-title mb-6">Try the idea</h2>
            <Demo />
          </section>
        )}

        <section className="mt-16 md:mt-24">
          <h2 className="section-title mb-8">Screens</h2>
          {/* Each picture gets width by its shape, so rows line up and phone screens stay phone sized */}
          <div className="flex flex-wrap gap-x-6 gap-y-10">
            {gallery(p).map(({ src, width, height, caption }) => {
              const ratio = width / height;
              return (
                <figure key={src} style={{ flex: `${ratio} 1 ${ratio * 19}rem`, maxWidth: `${ratio * 38}rem` }}>
                  <a href={src} target="_blank" className="block" aria-label={`Open full size: ${caption}`}>
                    <Image src={src} width={width} height={height} alt={caption} sizes={ratio > 1 ? "(min-width: 1152px) 720px, 100vw" : "(min-width: 640px) 360px, 60vw"} className="w-full h-auto" />
                  </a>
                  <figcaption className="mt-3 text-[0.9375rem] text-white/65 max-w-[60ch]">{caption}</figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        <section className="mt-16 md:mt-24 max-w-[48rem]">
          <h2 className="section-title mb-5">Result</h2>
          <p className="text-xl md:text-2xl leading-snug text-white/85">{p.result}</p>
          {posts.map((post) => (
            <p key={post.slug} className="mt-6">
              <Link href={`/blog/${post.slug}`} className="underline underline-offset-4 hover:text-white/70">
                Read how it works: {post.title}
              </Link>
            </p>
          ))}
        </section>
      </article>

      <nav aria-label="Next project" className="mt-20 md:mt-32 border-t border-white/25 pt-8">
        <Link href={`/work/${next.id}`} className="group grid md:grid-cols-[1fr_22rem] gap-6 items-end">
          <span>
            <span className="block text-white/65 mb-2">Next project</span>
            <span className="section-title group-hover:underline underline-offset-8 decoration-1">{next.title}</span>
          </span>
          <Halftone id={next.id} alt="" sizes="(min-width: 768px) 352px, 100vw" className="aspect-[16/10]" />
        </Link>
      </nav>
    </PageShell>
  );
}
