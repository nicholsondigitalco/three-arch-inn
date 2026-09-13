import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { getBlogPostBySlug } from "@/lib/blog-actions";
import { CalendarDays, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Script from "next/script";

// Use dynamic rendering for blog posts since they're database-driven
export const dynamic = "force-dynamic";

type ContentBlock = {
  id: string;
  type: "heading1" | "heading2" | "paragraph" | "image";
  content: string;
};

function parseContent(content: string): ContentBlock[] | null {
  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Not JSON, return null to use legacy rendering
  }
  return null;
}

function renderBlocks(blocks: ContentBlock[]) {
  return blocks.map((block) => {
    switch (block.type) {
      case "heading1":
        return (
          <h2
            key={block.id}
            className="font-serif text-3xl text-foreground mt-10 mb-4"
          >
            {block.content}
          </h2>
        );
      case "heading2":
        return (
          <h3
            key={block.id}
            className="font-serif text-2xl text-foreground mt-8 mb-3"
          >
            {block.content}
          </h3>
        );
      case "paragraph":
        // Handle inline bold text
        const parts = block.content.split(/(\*\*.*?\*\*)/g);
        return (
          <p
            key={block.id}
            className="text-muted-foreground leading-relaxed mb-4"
          >
            {parts.map((part, i) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong key={i} className="text-foreground">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return part;
            })}
          </p>
        );
      case "image":
        return (
          <div
            key={block.id}
            className="relative aspect-video rounded-sm overflow-hidden my-8"
          >
            <Image
              src={block.content}
              alt="Blog content image"
              fill
              className="object-cover"
            />
          </div>
        );
      default:
        return null;
    }
  });
}

function renderLegacyContent(content: string) {
  return content.split("\n").map((paragraph, index) => {
    const trimmed = paragraph.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("## ")) {
      return (
        <h2
          key={index}
          className="font-serif text-2xl text-foreground mt-10 mb-4"
        >
          {trimmed.replace("## ", "")}
        </h2>
      );
    }

    if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
      return (
        <p key={index} className="font-medium text-foreground">
          {trimmed.replace(/\*\*/g, "")}
        </p>
      );
    }

    if (trimmed.startsWith("- ")) {
      return (
        <li key={index} className="text-muted-foreground ml-4">
          {trimmed.replace("- ", "")}
        </li>
      );
    }

    // Handle inline bold text
    const parts = trimmed.split(/(\*\*.*?\*\*)/g);
    return (
      <p key={index} className="text-muted-foreground leading-relaxed mb-4">
        {parts.map((part, i) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={i} className="text-foreground">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return part;
        })}
      </p>
    );
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found | Three Arch Inn",
    };
  }

  return {
    title: `${post.title} | Three Arch Inn`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const blocks = parseContent(post.content);

  return (
    <>
      <Script id="reservation-key-config" strategy="beforeInteractive">
        {`
          window.ReservationKeyConfig = {
            idAccount: 89449,
            idReservationPage: 120499,
            embedMode: "auto",
            drawerWidth: "full",
            searchView: "availability",
            triggerSelector: "#rk-book-now"
          };
        `}
      </Script>
      <Script
        src="https://v2.reservationkey.com/p/embed.js"
        strategy="afterInteractive"
      />

      <Header />
      <main className="pt-24 pb-20 min-h-screen bg-background">
        <article className="max-w-3xl mx-auto px-6">
          {/* Back Link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          {/* Hero Image */}
          {post.featured_image && (
            <div className="aspect-[16/9] relative rounded-sm overflow-hidden mb-8">
              <Image
                src={post.featured_image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Post Header */}
          <header className="mb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <CalendarDays className="w-4 h-4" />
              <time dateTime={post.published_at}>
                {new Date(post.published_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
              {post.title}
            </h1>
          </header>

          {/* Post Content */}
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-normal">
            {blocks ? renderBlocks(blocks) : renderLegacyContent(post.content)}
          </div>

          {/* CTA */}
          <div className="mt-16 p-8 bg-muted/30 rounded-sm text-center">
            <h3 className="font-serif text-2xl text-foreground mb-3">
              Ready to Experience the Oregon Coast?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Book your stay at Three Arch Inn and discover the magic of
              Oceanside for yourself.
            </p>
            <Button id="rk-book-now" size="lg" className="px-8">
              Check Availability
            </Button>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
