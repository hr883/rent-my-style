import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RouteFooter, RouteHeader } from "@/app/components/route-chrome";
import { blogPosts, getBlogPost } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return notFound();

  return (
    <div className="route-page-shell">
      <RouteHeader />
      <main className="route-content blog-post-page">
        <section className="blog-post-hero">
          <div>
            <span>Blog</span>
            <h1>{post.title}</h1>
            <p>{post.excerpt}</p>
          </div>
          <div className="blog-post-image">
            <Image src={post.image} alt={post.title} width={1100} height={780} priority className="fashion-image" />
          </div>
        </section>
        <article className="blog-post-copy">
          <p>
            Renting designer wear works best when the date, fit and styling details are planned early.
            This guide keeps the decisions simple so the outfit feels special without becoming one more
            event-week pressure.
          </p>
          <p>
            Choose the outfit category first, then confirm the rental window, size notes and accessories.
            A focused edit helps every celebration look considered while keeping the wardrobe circular.
          </p>
          <p>
            For a quick start, browse new arrivals or jump into occasion-based collections and compare
            the pieces that match your event.
          </p>
          <div className="hero-link-row">
            <Link href="/collections/new-arrivals" className="dark-cta">
              Browse new arrivals
            </Link>
            <Link href="/blog" className="outline-dark">
              Back to blog
            </Link>
          </div>
        </article>
      </main>
      <RouteFooter />
    </div>
  );
}
