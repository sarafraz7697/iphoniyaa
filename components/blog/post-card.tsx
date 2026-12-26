import Link from "next/link";
import { PartArt } from "@/components/product/part-art";
import { blogCategories } from "@/data/posts";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import type { Post } from "@/types";

export function categoryName(slug: string): string {
  return blogCategories.find((category) => category.slug === slug)?.name ?? "";
}

export function PostMeta({ post }: { post: Post }) {
  return (
    <p className="flex flex-wrap gap-x-2 text-xs text-muted">
      <span>{post.author}</span>
      <span aria-hidden="true">·</span>
      <span>{post.publishedAt}</span>
      <span aria-hidden="true">·</span>
      <span>{formatNumber(post.readingMinutes)} دقیقه مطالعه</span>
    </p>
  );
}

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex gap-4",
        featured ? "flex-col md:flex-row md:items-center md:gap-8" : "items-center",
      )}
    >
      <div
        className={cn(
          "shrink-0 overflow-hidden rounded-lg",
          featured ? "aspect-[16/10] w-full md:w-1/2" : "size-24 md:size-28",
        )}
      >
        <PartArt kind={post.kind} />
      </div>
      <div className="min-w-0 space-y-1.5">
        <p className="text-xs font-bold text-brand">{categoryName(post.category)}</p>
        <h3 className={cn("font-extrabold group-hover:text-brand", featured && "text-2xl")}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        {featured && <p className="text-sm text-muted">{post.excerpt}</p>}
        <PostMeta post={post} />
      </div>
    </article>
  );
}
