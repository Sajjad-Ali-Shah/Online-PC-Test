import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS, TOOLS } from "@/lib/data";
import { ToolCard } from "@/components/ui/ToolCard";
import { notFound } from "next/navigation";

const ALL_POSTS = [
  ...BLOG_POSTS,
  { id: "dead-pixel-fix", title: "How to Fix Stuck Pixels on Your Monitor", excerpt: "Stuck pixels can often be fixed using specific software techniques. Here's everything you need to know.", date: "2024-12-28", readTime: "5 min read", category: "Guides", slug: "dead-pixel-fix" },
  { id: "webcam-not-working", title: "Webcam Not Working? Here's How to Fix It", excerpt: "A complete troubleshooting guide for webcam issues on Windows, macOS, and Chrome.", date: "2024-12-20", readTime: "7 min read", category: "Troubleshooting", slug: "webcam-not-working" },
  { id: "keyboard-cleaning-guide", title: "How to Clean Your Keyboard Properly", excerpt: "A dirty keyboard can cause stuck keys. Learn the safe way to clean mechanical and membrane keyboards.", date: "2024-12-15", readTime: "4 min read", category: "Guides", slug: "keyboard-cleaning-guide" },
  { id: "fps-vs-hz", title: "FPS vs Refresh Rate: What's the Difference?", excerpt: "Understanding the relationship between your GPU's frame rate and your monitor's refresh rate.", date: "2024-12-08", readTime: "6 min read", category: "Education", slug: "fps-vs-hz" },
];

export async function generateStaticParams() {
  return ALL_POSTS.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = ALL_POSTS.find(p => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = ALL_POSTS.find(p => p.slug === slug);
  if (!post) notFound();
  const relatedTools = TOOLS.slice(0, 4);

  return (
    <div style={{ paddingTop: "2.5rem", paddingBottom: "5rem" }}>
      <div className="container-site" style={{ maxWidth: "800px" }}>
        <nav style={{ display: "flex", gap: "0.5rem", fontSize: "0.83rem", color: "var(--text-muted)", marginBottom: "1.5rem" }}>
          <Link href="/" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Home</Link>
          <span>›</span>
          <Link href="/blog" style={{ color: "var(--text-muted)", textDecoration: "none" }}>Blog</Link>
          <span>›</span>
          <span style={{ color: "var(--text)" }}>{post.title}</span>
        </nav>

        <span className="badge badge-purple" style={{ marginBottom: "1rem" }}>{post.category}</span>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.75rem,4vw,2.5rem)", fontWeight: 800, color: "var(--text)", lineHeight: 1.2, marginBottom: "1rem" }}>{post.title}</h1>
        <div style={{ display: "flex", gap: "1rem", color: "var(--text-muted)", fontSize: "0.83rem", marginBottom: "2rem" }}>
          <span>📅 {post.date}</span><span>·</span><span>⏱️ {post.readTime}</span>
        </div>
        <div className="ad-placeholder" style={{ height: "90px", marginBottom: "2rem" }}>Advertisement · 728×90</div>

        <div style={{ color: "var(--text)", lineHeight: 1.8, fontSize: "1rem" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", marginBottom: "1.5rem" }}>{post.excerpt}</p>
          <p style={{ marginBottom: "1.5rem" }}>This guide covers everything you need to know about this topic. We've put together the most comprehensive and up-to-date information to help you get the best results from your hardware testing.</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.35rem", color: "var(--text)", margin: "2rem 0 1rem" }}>Getting Started</h2>
          <p style={{ marginBottom: "1.5rem" }}>Before we dive in, make sure you have a modern browser (Chrome, Firefox, or Edge recommended) for the best experience with our browser-based testing tools. No downloads or installations are required.</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.35rem", color: "var(--text)", margin: "2rem 0 1rem" }}>Step-by-Step Guide</h2>
          <ol style={{ paddingLeft: "1.5rem", lineHeight: 2 }}>
            <li>Open the relevant tool from our <Link href="/categories" style={{ color: "#1d8ced" }}>tools directory</Link></li>
            <li>Follow the on-screen instructions for the specific test</li>
            <li>Review your results and compare with the benchmarks provided</li>
            <li>If issues are found, consult the troubleshooting section below</li>
          </ol>
          <div style={{ background: "rgba(29,140,237,0.08)", border: "1px solid rgba(29,140,237,0.2)", borderRadius: "0.875rem", padding: "1.25rem", margin: "2rem 0" }}>
            <strong style={{ color: "#1d8ced" }}>💡 Pro Tip:</strong> Run tests multiple times for the most accurate results. Single test results can be affected by temporary system load or network conditions.
          </div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.35rem", color: "var(--text)", margin: "2rem 0 1rem" }}>Common Issues & Fixes</h2>
          <p style={{ marginBottom: "1.5rem" }}>Most hardware issues can be identified quickly using our free testing tools. If a test reveals a problem, there are usually several steps you can take before considering hardware replacement.</p>
          <p>For more detailed guides, browse our <Link href="/blog" style={{ color: "#1d8ced" }}>full blog</Link> or explore the relevant tool page for troubleshooting tips specific to each device type.</p>
        </div>

        <div style={{ marginTop: "3rem" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text)", marginBottom: "1.25rem" }}>Try These Tools</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
            {relatedTools.map(t => <div key={t.id} style={{ position: "relative" }}><ToolCard tool={t} /></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
