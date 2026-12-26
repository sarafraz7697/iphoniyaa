import Link from "next/link";
import { PostCard } from "@/components/blog/post-card";
import { Breadcrumbs, EmptyState } from "@/components/ui/misc";
import { blogCategories } from "@/data/posts";
import { cn } from "@/lib/cn";
import type { Post } from "@/types";

export function BlogList({
  title,
  active = "",
  posts,
}: {
  title: string;
  active?: string;
  posts: Post[];
}) {
  const featured = posts.find((post) => post.featured);
  const rest = posts.filter((post) => post !== featured);
  const tabs = [
    { slug: "", name: "همه", href: "/blog" },
    ...blogCategories.map((item) => ({ ...item, href: `/blog/category/${item.slug}` })),
  ];

  return (
    <div className="shell">
      <Breadcrumbs
        items={[
          { label: "خانه", href: "/" },
          ...(active ? [{ label: "مجله", href: "/blog" }] : []),
          { label: title },
        ]}
      />
      <h1 className="mb-4 text-2xl font-black">{title}</h1>
      <nav aria-label="دسته‌های مجله">
        <ul className="mb-8 flex gap-2 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={tab.slug === active ? "page" : undefined}
                className={cn(
                  "block whitespace-nowrap rounded-full border px-4 py-1.5 text-sm",
                  tab.slug === active
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-surface hover:border-ink",
                )}
              >
                {tab.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {posts.length === 0 && (
        <EmptyState icon="chat" title="هنوز مقاله‌ای نیست" description="به‌زودی اضافه می‌شود." />
      )}
      {featured && (
        <div className="mb-10 border-b border-line pb-10">
          <PostCard post={featured} featured />
        </div>
      )}
      <ul className="grid gap-8 md:grid-cols-2">
        {rest.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </div>
  );
}
