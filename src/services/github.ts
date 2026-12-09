import "server-only";

import type { GitHubRepository } from "@/types/github";

const GITHUB_USERNAME = "pauloteixeira01";
const GITHUB_API_URL = "https://api.github.com";

const REVALIDATE_SECONDS = 3600;
const PAGE_SIZE = 100;
const MAX_PAGES = 20;

export async function getGitHubRepositories(): Promise<GitHubRepository[]> {
  const repositories = new Map<number, GitHubRepository>();

  const signal = AbortSignal.timeout(15000);

  for (let page = 1; page <= MAX_PAGES; page++) {
    const url = new URL(`/users/${GITHUB_USERNAME}/repos`, GITHUB_API_URL);

    url.searchParams.set("type", "owner");
    url.searchParams.set("sort", "full_name");
    url.searchParams.set("direction", "asc");
    url.searchParams.set("per_page", String(PAGE_SIZE));
    url.searchParams.set("page", String(page));

    const response = await fetch(url.toString(), {
      headers: {
        Accept: "application/vnd.github+json",
      },
      next: {
        revalidate: REVALIDATE_SECONDS,
      },
      signal,
    });

    if (!response.ok) {
      throw new Error(`GitHub API request failed: ${response.status}`);
    }

    const data: GitHubRepository[] = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid GitHub API response");
    }

    for (const repository of data) {
      repositories.set(repository.id, repository);
    }

    const hasNextPage = response.headers.get("link")?.includes('rel="next"');

    if (!hasNextPage) {
      return Array.from(repositories.values());
    }
  }

  throw new Error("GitHub pagination limit exceeded");
}
