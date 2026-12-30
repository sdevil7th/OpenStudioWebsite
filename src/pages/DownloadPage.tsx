import { Book, Clock, Copy, Cpu, Download, Rocket, type LucideProps } from "lucide-react";
import { Fragment, useState, type ComponentType, type ReactNode } from "react";
import PageSeo from "@/components/PageSeo";
import { downloadUpgradeNote, systemRequirementMatrix } from "@/data/downloads";
import { REPO } from "@/data/siteContent";
import { SITE_PATHS, docPath } from "@/constants/routes";
import { SITE_URL, STUDIO_URL } from "@/constants/site";
import { abbreviateDigest, formatBytes, formatLongDate } from "@/lib/format";
import { ArrowLink, Cta, DownloadCta, Eyebrow, GradIcon, StudioCta, WarnCallout } from "@/components/ui/primitives";
import { orderPlatforms, PLATFORMS, PLATFORM_ORDER, usePlatform, type PlatformId } from "@/hooks/usePlatform";
import { useReleaseInfo, type PlatformArtifact } from "@/hooks/useReleaseInfo";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useSpReveal } from "@/hooks/useSpReveal";

interface PlatformCopy {
  icon: ComponentType<LucideProps>;
  requires: string;
  steps: ReactNode[];
}

const PLATFORM_COPY: Record<PlatformId, Omit<PlatformCopy, "icon">> = {
  macos: {
    requires: "macOS 12 or later · Apple silicon & Intel",
    steps: [
      "Open the DMG, drag OpenStudio and the optional OpenStudio Support app to Applications, then eject the DMG.",
      "Open OpenStudio from Applications and follow the macOS prompts.",
      "Check the release notes for the signing and notarization status of your download.",
    ],
  },
  windows: {
    requires: "Windows 10 and 11 · x64",
    steps: [
      "Run the installer. It sets up the WebView2 and VC++ prerequisites.",
      <>
        If SmartScreen warns, choose <strong>More info</strong> → <strong>Run anyway</strong>.
      </>,
      "Launch OpenStudio and pick your audio device.",
    ],
  },
  linux: {
    requires: "DEB · x86-64 · Ubuntu 22.04+ (including 24.04) / Ubuntu-based Mint",
    steps: [
      "Open the .deb with Ubuntu App Center or Software, or Linux Mint’s package installer.",
      "Install the package, then launch OpenStudio from the application menu.",
      "Select JACK or ALSA in audio settings.",
    ],
  },
};

const APPIMAGE_COPY: Omit<PlatformCopy, "icon"> = {
  requires: "AppImage · x86-64 · compatible Linux host required",
  steps: [
    "Download the AppImage.",
    <>Run <code className="sp-code text-[12px]">chmod +x OpenStudio-*.AppImage</code>.</>,
    "Launch it, and select JACK or ALSA in audio settings.",
  ],
};

const Spec = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="sp-mono flex justify-between gap-[12px]">
    <span>{label}</span>
    <span className="text-[var(--sp-ink)] text-right [overflow-wrap:anywhere]">{children}</span>
  </div>
);

const downloadPageUrl = new URL(SITE_PATHS.download, SITE_URL).href;

const CopyDownloadLink = () => {
  const [result, setResult] = useState<"copied" | "manual" | null>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(downloadPageUrl);
      setResult("copied");
    } catch {
      setResult("manual");
    }
  };

  return (
    <div>
      <p className="text-[15px] -mt-[4px] mb-[14px]">Open this page on your computer to install the app.</p>
      <button
        type="button"
        className={STUDIO_URL ? "sp-btn sp-btn--outline w-full justify-center" : "sp-btn w-full"}
        onClick={copy}
        onBlur={() => {
          if (result === "copied") setResult(null);
        }}
      >
        <Copy aria-hidden="true" size={17} strokeWidth={1.7} />
        <span aria-live="polite">{result === "copied" ? "Link copied" : "Copy desktop download link"}</span>
      </button>
      {result === "manual" && (
        <label className="mt-3 block text-sm">
          <span aria-live="polite">Copy this link manually</span>
          <input
            className="mt-1 w-full rounded-lg border p-2"
            readOnly
            value={downloadPageUrl}
            onFocus={(event) => event.currentTarget.select()}
          />
        </label>
      )}
    </div>
  );
};

const DownloadPage = () => {
  const phone = useMediaQuery("(max-width: 639px)");
  const detected = usePlatform();
  const release = useReleaseInfo({ checksums: true });

  useSpReveal();

  const platforms = orderPlatforms(detected);
  const [primary, ...others] = platforms;
  const released = formatLongDate(release?.publishedAt);
  const artifactFor = (id: PlatformId): PlatformArtifact | undefined => release?.platforms[id];
  const checksumsUrl = release?.notesUrl ?? REPO.releases;

  return (
    <>
      <PageSeo
        description="Download OpenStudio for Windows, macOS or Linux. Find installers, checksums, system requirements and installation instructions."
        path={SITE_PATHS.download}
        title="Download OpenStudio: Free DAW for Windows, macOS & Linux"
      />

      {/* Hero */}
      <div className="sp-container pt-[64px]" data-sp-reveal="hero">
        <h1 className="sp-h1">Download OpenStudio.</h1>
        <p className="sp-lede max-w-[640px]">
          Free, open source, AGPLv3.
          {release ? (
            <>
              {" "}
              Version <code className="sp-code text-[15px] font-[600] text-[var(--sp-accent)]">{release.version}</code>
              {released ? `, released ${released}.` : "."}
            </>
          ) : null}
        </p>
        {phone ? (
          <>
            <StudioCta primary className="w-full justify-center mb-5" />
            <CopyDownloadLink />
            <div className="grid grid-cols-3 gap-2 mt-3 mb-[18px]">
              {PLATFORM_ORDER.map((id) => (
                <Cta
                  className="justify-center py-[13px] px-2 text-[#131b26] border-[#d9d7ff]"
                  key={id}
                  href={artifactFor(id)?.directUrl ?? PLATFORMS[id].href}
                  variant="outline"
                >
                  {PLATFORMS[id].label}
                </Cta>
              ))}
            </div>
          </>
        ) : (
          <div className="flex items-center gap-[16px] flex-wrap mb-[12px]">
            {detected ? (
              <>
                <DownloadCta direct withSize />
                <StudioCta />
              </>
            ) : STUDIO_URL ? (
              <StudioCta primary />
            ) : (
              <Cta href={artifactFor(primary.id)?.directUrl ?? primary.href} icon={Download}>
                Download for {primary.label}
              </Cta>
            )}
            {(STUDIO_URL && !detected ? platforms : others).map((entry) => (
              <Cta
                key={entry.id}
                href={artifactFor(entry.id)?.directUrl ?? entry.href}
                icon={entry.icon}
                variant="outline"
              >
                {entry.label}
              </Cta>
            ))}
          </div>
        )}
        <div className="sp-mono">
          {detected ? `Detected ${primary.label}. ` : "Pick your platform. "}
          Direct downloads use the GitHub release shown above · SHA-256 checksums below · release metadata at{" "}
          <a href="/releases/latest.json">/releases/latest.json</a>
        </div>
      </div>

      {/* Platform cards, detected OS first */}
      <div className="sp-container pt-[40px]">
        <div className="sp-grid-3" data-sp-reveal="stagger">
          {platforms.map((entry) => {
            const artifact = artifactFor(entry.id);
            const isLinuxDeb = entry.id === "linux" && artifact?.fileName?.toLowerCase().endsWith(".deb");
            const copy = entry.id === "linux" && !isLinuxDeb ? APPIMAGE_COPY : PLATFORM_COPY[entry.id];
            const isDetected = entry.id === detected;
            const size = formatBytes(artifact?.size);
            const digest = abbreviateDigest(artifact?.sha256);

            return (
              <div
                key={entry.id}
                className={`p-[24px_24px_26px] ${`sp-card${isDetected ? " sp-platform-card--detected" : ""}`}`}
                id={entry.id}
              >
                <div className="flex items-center gap-[10px] [font:700_20px/1.2_'Space_Grotesk',_sans-serif] tracking-[-0.02em] mb-[16px]">
                  <GradIcon icon={entry.icon} size={21} />
                  {entry.label}
                  {isDetected ? <span className="sp-platform-card__badge">Your OS</span> : null}
                </div>
                <div className="flex flex-col gap-[7px] pb-[16px] [border-bottom:1px_solid_var(--sp-hairline)] mb-[16px]">
                  <Spec label="Artifact">{artifact?.fileName ?? entry.artifactType}</Spec>
                  <Spec label="Size">{size ?? "—"}</Spec>
                  <Spec label="Requires">{copy.requires}</Spec>
                  <Spec label="SHA-256">
                    {digest ? (
                      <span title={artifact?.sha256 ?? undefined}>{digest}</span>
                    ) : (
                      <a className="sp-text-link" href={checksumsUrl} rel="noreferrer" target="_blank">
                        checksums.txt on the release
                      </a>
                    )}
                  </Spec>
                </div>
                <ol className="m-[0_0_18px] pl-[18px] flex flex-col gap-[8px] [font:400_13px/1.55_'Space_Grotesk',_sans-serif] text-[var(--sp-body)]">
                  {copy.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
                <Cta
                  href={artifactFor(entry.id)?.directUrl ?? entry.href}
                  icon={Download}
                  variant={isDetected ? "primary" : "outline"}
                >
                  Download for {entry.label}
                </Cta>
                {entry.id === "windows" && (
                  <div className="mt-[16px] text-[12px] text-[var(--sp-body)]">
                    <a className="sp-text-link inline-flex min-h-[24px] items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sp-accent)]" href="https://apps.microsoft.com/detail/9N3MQ442VXGW">
                      Get OpenStudio from Microsoft Store
                    </a>
                    <p className="m-0">Store updates arrive after Microsoft certification.</p>
                  </div>
                )}
                {isLinuxDeb && release.linuxAppImage?.directUrl ? (
                  <div className="mt-[16px] flex flex-col gap-[8px] [font:400_12px/1.55_'Space_Grotesk',_sans-serif] text-[var(--sp-body)]">
                    <a className="sp-text-link inline-flex min-h-[24px] self-start items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sp-accent)]" href={release.linuxAppImage.directUrl} rel="noreferrer">
                      Optional AppImage download
                    </a>
                    <p className="m-0">For compatible hosts; requires executable permission and host GTK/WebKit and FFmpeg libraries. Use the .deb on Ubuntu and Linux Mint.</p>
                  </div>
                ) : null}
                {entry.id === "linux" && release?.linuxSupportBundleUrl && (
                  <div className="mt-[16px] text-[12px] text-[var(--sp-body)]">
                    <a className="sp-text-link inline-flex min-h-[24px] items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sp-accent)]" href={release.linuxSupportBundleUrl}>
                      AppImages with OpenStudio Support
                    </a>
                    <p className="m-0">Extract the archive for both launchers. Open Support separately after closing the DAW.</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Before you install */}
      <div className="sp-container pt-[38px]" data-sp-reveal="rise" id="before-you-install">
        <WarnCallout label="Before you install">
          For direct downloads, check the release notes for signing details and compare the file’s SHA-256 with the
          published checksums. Windows or macOS may show a first-launch warning. For Linux,
          open the .deb in your package installer. If it opens Archive Manager, choose <strong>Open With</strong> and select
          the package installer. The optional AppImage needs <code className="sp-code">chmod +x</code>.
          <span className="block mt-3">{downloadUpgradeNote}</span>
        </WarnCallout>
      </div>

      {/* System requirements */}
      <div className="sp-container pt-[46px]" data-sp-reveal="rise" id="requirements">
        <h2 className="sp-kicker">System requirements</h2>
        <div className="sp-card sp-card--tight sp-scroll-x">
          <dl className="sm:hidden">
            {systemRequirementMatrix.map((row) => (
              <div key={row.component} className="p-[18px] border-t border-[var(--sp-hairline)] first:border-t-0">
                <dt className="mb-3 [font:600_14px/1.4_'Space_Grotesk',_sans-serif]">{row.component}</dt>
                <dd>
                  <dl className="space-y-3">
                    {([
                      ["Minimum", row.minimum],
                      ["Recommended", row.recommended],
                    ] as const).map(([label, value]) => (
                      <div key={label}>
                        <dt className="mb-1 [font:500_10px/1.4_'JetBrains_Mono',_monospace] tracking-[0.14em] uppercase text-[var(--sp-mono-muted)]">
                          {label}
                        </dt>
                        <dd className="[font:400_13px/1.5_'Space_Grotesk',_sans-serif] text-[var(--sp-body)]">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </dd>
              </div>
            ))}
          </dl>
          <div className="hidden sm:grid [grid-template-columns:1.1fr_1fr_1fr] min-w-[640px]">
            <div className="sp-matrix__sticky p-[13px_18px] [border-right:1px_solid_var(--sp-hairline)]" />
            {["Minimum", "Recommended"].map((heading, index) => (
              <div
                className="p-[13px_18px] [font:500_10px/1.4_'JetBrains_Mono',_monospace] tracking-[0.14em] uppercase text-[var(--sp-mono-muted)]"
                key={heading}
                style={{ borderRight: index === 0 ? "1px solid var(--sp-hairline)" : undefined }}
              >
                {heading}
              </div>
            ))}
            {systemRequirementMatrix.map((row) => (
              <Fragment key={row.component}>
                <div className="sp-matrix__sticky p-[13px_18px] [border-top:1px_solid_var(--sp-hairline)] [border-right:1px_solid_var(--sp-hairline)] [font:600_13px/1.4_'Space_Grotesk',_sans-serif]">
                  {row.component}
                </div>
                <div className="p-[13px_18px] [border-top:1px_solid_var(--sp-hairline)] [border-right:1px_solid_var(--sp-hairline)] [font:400_13px/1.5_'Space_Grotesk',_sans-serif] text-[var(--sp-body)]">
                  {row.minimum}
                </div>
                <div className="p-[13px_18px] [border-top:1px_solid_var(--sp-hairline)] [font:400_13px/1.5_'Space_Grotesk',_sans-serif] text-[var(--sp-body)]">
                  {row.recommended}
                </div>
              </Fragment>
            ))}
          </div>
        </div>
        <p className="sp-mono m-[12px_0_0] leading-[1.6]">
          For optional AI Tools, check{" "}
          <ArrowLink to={`${docPath("ai-runtime-setup")}#hardware`}>hardware requirements by model</ArrowLink>.
        </p>
      </div>

      {/* AI Runtime + Updates */}
      <div className="sp-container pt-[34px]">
        <div className="sp-grid-2 gap-[18px]" data-sp-reveal="stagger">
          <div className="sp-card p-[26px_28px]">
            <Eyebrow icon={Cpu}>Optional · Installed from inside the app</Eyebrow>
            <h2 className="sp-h2 text-[26px]">AI Tools</h2>
            <p className="sp-body max-w-[420px] mb-[14px]">
              Click AI at the top right to choose models for voice cloning, dubbing, stems or music. Check download sizes, hardware
              needs and any access terms for each one. You can record, edit and mix without installing them.
            </p>
            <ArrowLink to={docPath("ai-runtime-setup")}>AI Tools setup</ArrowLink>
          </div>
          <div className="sp-card p-[26px_28px]">
            <Eyebrow icon={Clock}>Updates</Eyebrow>
            <h2 className="sp-h2 text-[26px]">How update checks work</h2>
            <p className="sp-body max-w-[420px] mb-[14px]">
              The app reads public release metadata to tell you a newer build exists, and you can check manually from
              Help → Check for Updates. It only reads metadata to discover new versions. It does not sign, download, or
              apply patches silently in the background.
            </p>
            <ArrowLink to={`${SITE_PATHS.releases}#endpoints`}>Release endpoints</ArrowLink>
          </div>
        </div>
      </div>

      {/* Next step */}
      <div
        className="sp-container mt-[52px] pt-[44px] pb-[62px] [border-top:1px_solid_var(--sp-hairline)] flex items-center gap-[16px] flex-wrap"
        data-sp-reveal="stagger"
      >
        <Cta icon={Book} to={docPath("getting-started")}>
          Getting started guide
        </Cta>
        <Cta icon={Rocket} to={docPath("first-session")} variant="outline">
          Your first session
        </Cta>
      </div>
    </>
  );
};

export default DownloadPage;
