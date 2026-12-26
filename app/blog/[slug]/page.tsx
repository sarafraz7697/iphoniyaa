import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categoryName, PostCard, PostMeta } from "@/components/blog/post-card";
import { PartArt } from "@/components/product/part-art";
import { Breadcrumbs, SectionHeading } from "@/components/ui/misc";
import { getPost, posts } from "@/data/posts";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { articleData } from "@/lib/structured-data";

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  // Same category first, then the rest.
  const related = posts
    .filter((other) => other.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  return (
    <div className="shell">
      <JsonLd data={articleData(post)} />
      <Breadcrumbs
        items={[
          { label: "خانه", href: "/" },
          { label: "مجله", href: "/blog" },
          { label: categoryName(post.category), href: `/blog/category/${post.category}` },
          { label: post.title },
        ]}
      />
      <article className="mx-auto max-w-2xl space-y-6">
        <header className="space-y-3">
          <h1 className="text-3xl font-black md:text-4xl">{post.title}</h1>
          <p className="text-lg text-muted">{post.excerpt}</p>
          <PostMeta post={post} />
        </header>
        <div className="aspect-[2/1] overflow-hidden rounded-xl">
          <PartArt kind={post.kind} />
        </div>
        {post.body.map((section, index) => (
          <section key={index} className="space-y-3 text-[1.05rem] leading-8">
            {section.heading && <h2 className="text-xl font-extrabold">{section.heading}</h2>}
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </article>
      <section className="mt-14">
        <SectionHeading title="مقاله‌های مرتبط" href="/blog" />
        <ul className="grid gap-6 md:grid-cols-3">
          {related.map((other) => (
            <li key={other.slug}>
              <PostCard post={other} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
