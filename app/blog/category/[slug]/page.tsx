import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogList } from "@/components/blog/blog-list";
import { blogCategories, posts } from "@/data/posts";
import { pageMetadata } from "@/lib/seo";

const find = (slug: string) => blogCategories.find((category) => category.slug === slug);

export function generateStaticParams() {
  return blogCategories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/category/[slug]">): Promise<Metadata> {
  const category = find((await params).slug);
  if (!category) return {};
  return pageMetadata({
    title: `${category.name} قطعات موبایل`,
    description: `مقاله‌های ${category.name} در مجله آیفونیا.`,
    path: `/blog/category/${category.slug}`,
  });
}

export default async function BlogCategoryPage({ params }: PageProps<"/blog/category/[slug]">) {
  const category = find((await params).slug);
  if (!category) notFound();
  return (
    <BlogList
      title={category.name}
      active={category.slug}
      posts={posts.filter((post) => post.category === category.slug)}
    />
  );
}
