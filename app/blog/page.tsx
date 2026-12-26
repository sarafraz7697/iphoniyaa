import { BlogList } from "@/components/blog/blog-list";
import { posts } from "@/data/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "مجله",
  description: "راهنمای خرید قطعات موبایل، آموزش تعمیر و نگهداری گوشی.",
  path: "/blog",
});

export default function BlogPage() {
  return <BlogList title="مجله آیفونیا" posts={posts} />;
}
