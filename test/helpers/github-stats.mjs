/** Match only the exact local deployment or public collector URL. */
export const statsEndpoint = (origin, name) => {
  const urls = new Set([
    new URL(`/github/${name}.json`, origin).href,
    `https://raw.githubusercontent.com/sdevil7th/OpenStudioWebsite/public-github-stats/github/${name}.json`,
  ]);
  return url => urls.has(url.href);
};
