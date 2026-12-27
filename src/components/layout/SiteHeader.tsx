import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SITE_NAME, STUDIO_URL } from "@/constants/site";
import { SITE_PATHS } from "@/constants/routes";
import { OPENSTUDIO_MARK } from "@/data/siteContent";
import { formatBytes } from "@/lib/format";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { PLATFORMS, usePlatform } from "@/hooks/usePlatform";
import { useReleaseInfo } from "@/hooks/useReleaseInfo";

const NAV_ITEMS = [
  { label: "Features", to: SITE_PATHS.features },
  { label: "NAM Rack", to: SITE_PATHS.namRack },
  { label: "AI Tools", to: SITE_PATHS.ai },
  { label: "Docs", to: SITE_PATHS.docs },
  { label: "Blog", to: SITE_PATHS.blog },
  { label: "Community", to: SITE_PATHS.community },
];
const MOBILE_NAV_ITEMS = [...NAV_ITEMS, { label: "Releases", to: SITE_PATHS.releases }];

const StudioNavLink = () => STUDIO_URL ? (
  <a className="sp-nav__link min-h-11 whitespace-nowrap max-[900px]:text-[15px]" href={STUDIO_URL} rel="noreferrer">
    Open Studio
    <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.8} />
  </a>
) : null;

const SiteHeader = () => {
  const desktop = useMediaQuery("(min-width: 901px)");
  const [open, setOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const platform = usePlatform();
  const release = useReleaseInfo();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, desktop]);

  useEffect(() => {
    if (!open) return;
    // Safari may leave focus on the document when the toggle is clicked.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setOpen(false);
      menuToggle.current?.focus({ preventScroll: true });
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const platformInfo = platform ? PLATFORMS[platform] : null;
  const size = platform ? formatBytes(release?.platforms[platform].size) : null;
  const meta = [release ? `v${release.version}` : null, size].filter(Boolean).join(" · ");

  return (
    <header className="sp-nav">
      <div className="sp-container sp-nav__inner gap-5 max-[360px]:gap-2">
        <div className={`flex items-center min-w-0 ${STUDIO_URL ? "gap-3 lg:gap-[34px]" : "gap-[34px]"}`}>
          <Link className="flex shrink-0 items-center gap-[9px]" to={SITE_PATHS.home}>
            <img className="w-[26px] h-[26px] block" alt={SITE_NAME} src={OPENSTUDIO_MARK} />
            <span className="[font:700_16px/1_'Space_Grotesk',_sans-serif] tracking-[-0.02em]">{SITE_NAME}</span>
          </Link>
          <nav aria-label="Primary" className={STUDIO_URL ? "sp-nav__links whitespace-nowrap max-[1099px]:gap-3" : "sp-nav__links"}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                className={({ isActive }) => `sp-nav__link${isActive ? " sp-nav__link--active" : ""}`}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
            <StudioNavLink />
          </nav>
        </div>
        <div className="sp-nav__actions gap-[13px] max-[360px]:gap-2">
          {meta ? (
            <span className={`sp-mono sp-nav__meta ${STUDIO_URL ? "max-[1240px]:hidden" : "max-[1100px]:hidden"}`}>{meta}</span>
          ) : null}
          <Link className="sp-btn sp-btn--sm sp-nav__download max-[360px]:px-2" to={SITE_PATHS.download}>
            <Download aria-hidden="true" size={16} strokeWidth={1.8} />
            <span className="sp-btn__label sp-nav__label--long">
              {platformInfo ? `Download for ${platformInfo.label}` : "Download"}
            </span>
            <span className="sp-btn__label sp-nav__label--short">Download</span>
          </Link>
          <button
            ref={menuToggle}
            aria-controls="sp-mobile-navigation"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            className="sp-btn sp-btn--outline sp-btn--sm sp-nav__menu-toggle"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? <X aria-hidden="true" size={16} /> : <Menu aria-hidden="true" size={16} />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="sp-mobile-navigation" aria-label="Primary mobile" className="sp-nav__mobile">
          <StudioNavLink />
          {MOBILE_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) => `sp-nav__link text-[15px]${isActive ? " sp-nav__link--active" : ""}`}
              onClick={() => setOpen(false)}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      ) : null}
    </header>
  );
};

export default SiteHeader;
