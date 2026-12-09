export type GitHubRepository = {
  readonly id: number;
  readonly name: string;
  readonly full_name: string;
  readonly description: string | null;
  readonly html_url: string;
  readonly homepage: string | null;
  readonly language: string | null;
  readonly stargazers_count: number;
  readonly forks_count: number;
  readonly created_at: string;
  readonly updated_at: string;
  readonly pushed_at: string | null;
  readonly topics: readonly string[];
  readonly fork: boolean;
  readonly archived: boolean;
};
