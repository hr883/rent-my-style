import Image from "next/image";
import Link from "next/link";
import { RouteFooter, RouteHeader } from "@/app/components/route-chrome";
import { blogPosts } from "@/lib/catalog";

export default function BlogIndexPage() {
  return (
    <div className="route-page-shell">
      <RouteHeader />
      <main className="route-content blog-index-page">
        <section className="blog-hero">
          <div className="blog-hero-copy">
            <span>From the blog</span>
            <h1>Stories, styling and rental guides</h1>
            <p>Read advice for event dressing, circular fashion and smoother rental planning.</p>
          </div>
        </section>

        <section className="blog-list">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
              <div className="blog-card-image">
                <Image src={post.image} alt={post.title} width={720} height={520} className="fashion-image" />
              </div>
              <div className="blog-card-copy">
                <span>Style guide</span>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <strong>Read article</strong>
              </div>
            </Link>
          ))}
        </section>
      </main>
      <RouteFooter />
    </div>
  );
}
