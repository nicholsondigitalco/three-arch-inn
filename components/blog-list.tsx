import Image from "next/image";
import Link from "next/link";
import { getBlogPosts } from "@/lib/blog-actions";
import { CalendarDays } from "lucide-react";

export async function BlogList() {
  const posts = await getBlogPosts();

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No blog posts yet. Check back soon!</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {posts.map((post) => (
        <Link
          key={post.id}
          href={`/blog/${post.slug}`}
          className="group block bg-card rounded-sm border border-border overflow-hidden hover:border-accent/50 transition-colors"
        >
          {post.featured_image && (
            <div className="aspect-[16/10] relative overflow-hidden">
              <Image
                src={post.featured_image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          )}
          <div className="p-6">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
              <CalendarDays className="w-3.5 h-3.5" />
              <time dateTime={post.published_at}>
                {new Date(post.published_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>
            <h2 className="font-serif text-xl md:text-2xl text-foreground mb-3 group-hover:text-primary transition-colors">
              {post.title}
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
            <span className="inline-block mt-4 text-sm text-primary font-medium">
              Read More
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
