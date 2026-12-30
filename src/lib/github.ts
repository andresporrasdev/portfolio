import type { GitHubRepoData } from "@/types";

const GITHUB_USERNAME = "andresporrasdev";
const GITHUB_API = "https://api.github.com";
const GITHUB_RAW = "https://raw.githubusercontent.com";

async function fetchGitHubApi(
  path: string,
  accept: string = "application/vnd.github.v3+json"
): Promise<Response> {
  const url = `${GITHUB_API}${path}`;
  const request = (headers: HeadersInit) =>
    fetch(url, { headers, next: { revalidate: 3600 } });

  const token = process.env.GITHUB_TOKEN;
  let res = await request(
    token
      ? { Accept: accept, Authorization: `Bearer ${token}` }
      : { Accept: accept }
  );

  // GitHub rejects an expired or revoked token even for public repos,
  // so retry anonymously instead of losing the data.
  if (res.status === 401 && token) {
    console.error(
      "[github] GITHUB_TOKEN was rejected (401). It is probably expired; retrying without it."
    );
    res = await request({ Accept: accept });
  }

  if (!res.ok) {
    console.error(`[github] ${path} failed with status ${res.status}`);
  }
  return res;
}

export async function getRepoData(
  repoName: string
): Promise<GitHubRepoData | null> {
  try {
    const res = await fetchGitHubApi(`/repos/${GITHUB_USERNAME}/${repoName}`);

    if (!res.ok) return null;

    const data = await res.json();
    return {
      description: data.description,
      language: data.language,
      stars: data.stargazers_count,
      forks: data.forks_count,
      topics: data.topics || [],
      updatedAt: data.updated_at,
      homepage: data.homepage,
      defaultBranch: data.default_branch || "main",
    };
  } catch {
    return null;
  }
}

export async function getRepoReadme(
  repoName: string
): Promise<string | null> {
  // Public READMEs are served raw without a token or API quota.
  // HEAD resolves to the default branch.
  try {
    const raw = await fetch(
      `${GITHUB_RAW}/${GITHUB_USERNAME}/${repoName}/HEAD/README.md`,
      { next: { revalidate: 3600 } }
    );
    if (raw.ok) return await raw.text();
  } catch {
    // Fall through to the API
  }

  // The API also finds READMEs with a different file name or location
  try {
    const res = await fetchGitHubApi(
      `/repos/${GITHUB_USERNAME}/${repoName}/readme`,
      "application/vnd.github.v3.raw"
    );
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

export function parseReadmeImages(
  readme: string,
  repoName: string,
  defaultBranch: string = "HEAD"
): string[] {
  const images: string[] = [];

  // Match markdown images: ![alt](url)
  const mdImageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
  let match;
  while ((match = mdImageRegex.exec(readme)) !== null) {
    images.push(resolveGitHubImageUrl(match[2], repoName, defaultBranch));
  }

  // Match HTML img tags: <img src="url" />
  const htmlImageRegex = /<img[^>]+src=["']([^"']+)["']/gi;
  while ((match = htmlImageRegex.exec(readme)) !== null) {
    images.push(resolveGitHubImageUrl(match[1], repoName, defaultBranch));
  }

  return images;
}

function resolveGitHubImageUrl(
  url: string,
  repoName: string,
  defaultBranch: string
): string {
  // Already absolute URL
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  // Relative path — convert to raw GitHub URL
  const cleanPath = url.replace(/^\.\//, "");
  return `${GITHUB_RAW}/${GITHUB_USERNAME}/${repoName}/${defaultBranch}/${cleanPath}`;
}

export function parseReadmeDescription(readme: string): string {
  const lines = readme.split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    // Skip headings, empty lines, badges, images
    if (
      trimmed === "" ||
      trimmed.startsWith("#") ||
      trimmed.startsWith("![") ||
      trimmed.startsWith("<img") ||
      trimmed.startsWith("[![") ||
      trimmed.startsWith("---") ||
      trimmed.startsWith("```")
    ) {
      continue;
    }
    // Found a paragraph (drop the marker if it is a blockquote)
    return trimmed.replace(/^>\s*/, "");
  }
  return "";
}
