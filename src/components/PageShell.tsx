import { Footer } from "./Footer";

/** Frame for every page except the home page */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="main" className="bg-black text-white min-h-dvh pt-32 md:pt-44 pb-24 md:pb-36 px-5 md:px-10">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
      <Footer />
    </>
  );
}

export const SITE_URL = "https://dhruvitnavadiya.vercel.app";

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const breadcrumbs = (...trail: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + path })),
});

export const AUTHOR = { "@type": "Person", name: "Dhruvit Navadiya", url: `${SITE_URL}/` };
