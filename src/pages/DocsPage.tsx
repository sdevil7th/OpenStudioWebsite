import { Book, Bug, ChevronRight, GitFork, Search } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import PageSeo from "@/components/PageSeo";
import { blogPosts } from "@/data/blogs";
import { REPO } from "@/data/siteContent";
import { SITE_PATHS, blogPostPath, docPath } from "@/constants/routes";
import { DOC_GROUPS, DOCS, getDoc, loadDocContent } from "@/features/docs/index";
import { useContentIntent } from "@/hooks/useContentIntent";
import { formatDate } from "@/lib/format";
import { ArrowLink, Cta, Eyebrow, GradIcon, Kicker } from "@/components/ui/primitives";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useSpReveal } from "@/hooks/useSpReveal";
import { categoryOf } from "@/data/blogCategories";

const warmGuide = (path: string) => {
  const doc = getDoc(path.split("/").pop());
  if (!doc || path !== docPath(doc.slug)) return;
  void import("@/pages/DocPage").catch(() => undefined);
  void loadDocContent(doc.slug).catch(() => undefined);
};

const DocsPage = () => {
  useSpReveal();
  useContentIntent(warmGuide);

  const [query, setQuery] = useState("");
  const phone = useMediaQuery("(max-width: 639px)");
  const terms = phone ? query.toLowerCase().trim().split(/\s+/).filter(Boolean) : [];
  const matches = DOCS.filter((doc) => {
    const text = `${doc.title} ${doc.summary} ${doc.slug}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });
  const searching = terms.length > 0;
  const resultLabel = matches.length
    ? `${matches.length} ${matches.length === 1 ? "guide" : "guides"} found`
    : "No guides found";
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <>
      <PageSeo
        description="Learn how to record, mix, clone a voice and dub a video in OpenStudio. Find setup help, keyboard shortcuts and troubleshooting steps."
        path={SITE_PATHS.docs}
        title="Documentation | OpenStudio"
      />

      <div className="sp-container pt-[64px]" data-sp-reveal="hero">
        <h1 className="sp-h1">Documentation.</h1>
        <p className="sp-lede max-w-[640px]">
          Set up your first recording, clone your voice from a track or add subtitles to a video.
          These guides cover OpenStudio 0.1.10 on Windows, macOS and Linux.
        </p>
        {phone && (
          <label className="flex items-center gap-3 px-4 py-[15px] mb-5 bg-white border border-[#d9d7ff] rounded-xl text-[#536184] focus-within:ring-2 focus-within:ring-[var(--sp-accent)]">
            <Search aria-hidden="true" size={18} className="shrink-0" />
            <input
              type="search"
              aria-label="Search guides"
              placeholder="Search guides"
              className="w-full min-w-0 text-[15px] text-[var(--sp-ink)] placeholder:text-[#536184] outline-none"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
            />
          </label>
        )}
        <div className={searching ? "hidden" : "flex items-center gap-[14px] flex-wrap"}>
          <Cta icon={ChevronRight} to={docPath("getting-started")}>
            Get started
          </Cta>
          <Cta to={docPath("speech-and-dubbing")} icon={Book} variant="outline">
            Speech &amp; dubbing
          </Cta>
          <Cta href={REPO.newIssue} icon={Bug} variant="outline">
            Open an issue
          </Cta>
          <Cta href={REPO.docs} icon={GitFork} variant="outline">
            Docs source on GitHub
          </Cta>
        </div>
      </div>

      {/* Blog spotlight — the deepest content on the site right now lives there */}
      <div className={searching ? "hidden" : "sp-container pt-[44px]"}>
        <div className="sp-card sp-card--dark p-[28px_30px]" data-sp-reveal="panel">
          <div className="sp-row min-[901px]:grid-cols-[.8fr_1.2fr] gap-[30px] items-start">
            <div>
              <Eyebrow icon={Book} tone="teal">
                Deep dives
              </Eyebrow>
              <h2 className="sp-h2 text-[26px] mb-[10px]">The blog goes further than these guides.</h2>
              <p className="sp-body text-[14px] text-[var(--sp-dark-body)] mb-[16px]">
                See how we made a screen recording speak three languages. Explore the recording tools, the NAM Rack
                and the MIDI editor through the projects that shaped them.
              </p>
              <ArrowLink to={SITE_PATHS.blog} tone="teal">
                All posts
              </ArrowLink>
            </div>
            <div className="flex flex-col gap-[10px]">
              {latestPosts.map((post) => (
                <Link
                  className="grid [grid-template-columns:1fr_auto] gap-[14px] items-center p-[12px_14px] rounded-[8px] [border:1px_solid_rgba(255,255,255,.14)]"
                  key={post.slug}
                  to={blogPostPath(post.slug)}
                >
                  <span>
                    <span className="block [font:600_14px/1.35_'Space_Grotesk',_sans-serif] text-[#f7f8fa] mb-[3px]">
                      {post.title}
                    </span>
                    <span className="sp-mono text-[var(--sp-dark-muted)]">
                      {categoryOf(post)} · {formatDate(post.date) ?? "—"} · {post.readTimeMinutes} min
                    </span>
                  </span>
                  <ChevronRight
                    aria-hidden="true"
                    size={14}
                    strokeWidth={2}
                    style={{ color: "var(--sp-teal-bright)" }}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={`sp-container pb-[62px] ${searching ? "" : "pt-[44px]"}`}>
        <div role="status">
          <Kicker>{searching ? resultLabel : "Guides"}</Kicker>
        </div>
        <div className="sp-grid-2" data-sp-reveal="stagger">
          {DOC_GROUPS.filter((group) => matches.some((doc) => doc.group === group.id)).map((group) => (
            <div key={group.id} className="sp-card p-[26px_28px_22px]">
              <div className="flex items-center gap-[10px] [font:700_19px/1.2_'Space_Grotesk',_sans-serif] tracking-[-0.02em] mb-[18px]">
                <GradIcon icon={group.icon} size={20} />
                {group.heading}
              </div>
              <div className="flex flex-col">
                {matches.filter((doc) => doc.group === group.id).map((entry, index) => (
                  <Link
                    className="flex gap-[12px] p-[13px_0]"
                    key={entry.slug}
                    style={{ borderTop: index > 0 ? "1px solid var(--sp-hairline)" : undefined }}
                    to={docPath(entry.slug)}
                  >
                    <span className="text-[var(--sp-accent)] pt-[2px]">
                      <ChevronRight aria-hidden="true" size={14} strokeWidth={2} />
                    </span>
                    <span>
                      <span className="block [font:600_14px/1.35_'Space_Grotesk',_sans-serif] mb-[3px]">
                        {entry.title}
                      </span>
                      <span className="sp-body block text-[12.5px] leading-[1.55]">{entry.summary}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default DocsPage;
