import { categoryOf } from "@/data/blogCategories";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { ArrowRight, Book } from "lucide-react";
import { Link } from "react-router-dom";
import PageSeo from "@/components/PageSeo";
import { blogPosts, getBlogIndexJsonLd, getBlogPostBySlug } from "@/data/blogs";
import { preloadBlogPostContent } from "@/data/blogContent";
import { useContentIntent } from "@/hooks/useContentIntent";
import { SITE_PATHS, blogPostPath } from "@/constants/routes";
import { formatDate } from "@/lib/format";
import { Eyebrow } from "@/components/ui/primitives";
import { useSpReveal } from "@/hooks/useSpReveal";

const warmPost = (path: string) => {
  const post = getBlogPostBySlug(path.split("/").pop());
  if (!post || path !== blogPostPath(post.slug)) return;
  void import("@/pages/BlogPostPage").catch(() => undefined);
  preloadBlogPostContent(post);
};

const ReadLabel = ({ children }: { children: string }) => (
  <span className="sp-link self-start" aria-hidden="true">
    {children}
    <ArrowRight size={13} strokeWidth={2} />
  </span>
);

const BlogPage = () => {
  const [featured, ...rest] = blogPosts;

  useSpReveal();
  useContentIntent(warmPost);

  return (
    <>
      <PageSeo
        description="Read OpenStudio engineering notes on DAW development, audio plugin hosting, AI music workflows, runtime packaging, and open source product decisions."
        path={SITE_PATHS.blog}
        jsonLd={getBlogIndexJsonLd()}
        title="OpenStudio Blog | Engineering Notes from an Open Source DAW"
      />

      <div className="sp-container pt-[64px]" data-sp-reveal="hero">
        <Eyebrow icon={Book}>Development notes from the maintainer</Eyebrow>
        <h1 className="sp-h1">Blog.</h1>
        <p className="sp-lede max-w-[600px]">
          What broke, what got faster, and why a decision went the way it did. These are development notes, written as
          the work happened.
        </p>
      </div>

      {/* Featured post */}
      {featured ? (
        <div className="sp-container pt-[34px]">
          <Link
            to={blogPostPath(featured.slug)}
            aria-labelledby={featured.slug}
            className="sp-card sp-featured-post overflow-hidden"
            data-sp-reveal="panel"
          >
            {featured.image ? (
              <ResponsiveImage
                className="block w-full h-full object-cover"
                sizes="(max-width: 640px) calc(100vw - 42px), (max-width: 900px) calc(100vw - 70px), (max-width: 1240px) calc((100vw - 70px) * 0.575), 673px"
                alt={featured.imageAlt ?? featured.title}
                src={featured.image}
                style={{ objectPosition: featured.imagePosition }}
              />
            ) : null}
            <div className="p-[32px_34px] flex flex-col justify-center">
              <div className="flex items-center gap-[10px] mb-[14px]">
                <span className="[font:500_9.5px/1_'JetBrains_Mono',_monospace] tracking-[0.14em] uppercase text-[#fff] [background:var(--sp-cta)] p-[6px_9px] rounded-[4px]">
                  Latest
                </span>
                <div className="sp-mono">
                  {categoryOf(featured)} · {formatDate(featured.date) ?? "—"} · {featured.readTimeMinutes} min read
                </div>
              </div>
              <h2 id={featured.slug} className="sp-h2 text-[30px] leading-[1.15] mb-[12px]">{featured.title}</h2>
              <p className="sp-body mb-[20px]">{featured.summary}</p>
              <ReadLabel>Read the post</ReadLabel>
            </div>
          </Link>
        </div>
      ) : null}

      {/* Remaining posts */}
      <div className="sp-container pt-[34px] pb-[62px]">
        <div className="sp-grid-3" data-sp-reveal="stagger">
          {rest.map((post) => (
            <Link
              key={post.slug}
              to={blogPostPath(post.slug)}
              aria-labelledby={post.slug}
              className="sp-card overflow-hidden flex flex-col"
            >
              {post.image ? (
                <ResponsiveImage
                  className="block w-full h-[150px] object-cover"
                  sizes="(max-width: 640px) calc(100vw - 42px), (max-width: 1000px) calc((100vw - 90px) / 2), (max-width: 1240px) calc((100vw - 110px) / 3), 377px"
                  alt={post.imageAlt ?? post.title}
                  loading="lazy"
                  src={post.image}
                  style={{ objectPosition: post.imagePosition }}
                />
              ) : null}
              <div className="p-[20px_22px_22px] flex flex-col gap-[9px] flex-1">
                <div className="flex items-center gap-[8px] flex-wrap">
                  <div className="sp-mono">{categoryOf(post)}</div>
                  <span className="text-[var(--sp-hairline)]">·</span>
                  <div className="sp-mono">{formatDate(post.date) ?? "—"}</div>
                  <span className="text-[var(--sp-hairline)]">·</span>
                  <div className="sp-mono">{post.readTimeMinutes} min</div>
                </div>
                <h2 id={post.slug} className="[font:700_17px/1.28_'Space_Grotesk',_sans-serif] tracking-[-0.02em]">
                  {post.title}
                </h2>
                <p className="sp-body text-[13px] leading-[1.6] flex-1">{post.summary}</p>
                <ReadLabel>Read</ReadLabel>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default BlogPage;
