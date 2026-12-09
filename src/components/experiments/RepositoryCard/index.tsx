import {
  FaGithub,
  FaStar,
  FaCodeFork,
  FaArrowUpRightFromSquare,
  FaCode,
} from "react-icons/fa6";

import type { GitHubRepository } from "@/types/github";

type RepositoryCardProps = {
  repository: GitHubRepository;
};

const languageColors: Record<string, string> = {
  TypeScript: "bg-blue-500",
  JavaScript: "bg-yellow-400",
  Python: "bg-blue-400",
  Go: "bg-cyan-400",
  Rust: "bg-orange-500",
  Java: "bg-red-500",
  HTML: "bg-orange-400",
  CSS: "bg-purple-500",
  Shell: "bg-green-400",
  C: "bg-gray-400",
  "C++": "bg-pink-500",
  "C#": "bg-purple-400",
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

export default function RepositoryCard({ repository }: RepositoryCardProps) {
  const languageColor = repository.language
    ? (languageColors[repository.language] ?? "bg-muted")
    : "bg-muted";

  return (
    <article className='group flex h-full min-w-0 flex-col border border-border bg-background/80 transition-colors hover:border-primary/50'>
      {/* Repository identification */}

      <div className='flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3'>
        <span className='flex items-center gap-2 text-xs tracking-widest text-primary'>
          <FaGithub aria-hidden='true' />
          REPOSITORY
        </span>

        <span
          className={`text-xs tracking-wider ${
            repository.archived ? "text-muted" : "text-primary/70"
          }`}
        >
          {repository.archived ? "ARCHIVED" : "PUBLIC"}
        </span>
      </div>

      {/* Repository information */}

      <div className='flex flex-1 flex-col p-5'>
        <h3 className='break-all font-orbitron text-sm font-bold leading-relaxed text-foreground transition-colors group-hover:text-primary'>
          {repository.name}
        </h3>

        <p className='mt-3 text-sm leading-relaxed text-muted'>
          {repository.description || "No repository description available."}
        </p>

        {/* Repository topics */}

        {repository.topics.length > 0 && (
          <div className='mt-4 flex flex-wrap gap-2'>
            {repository.topics.slice(0, 5).map((topic) => (
              <span
                key={topic}
                className='break-all border border-secondary/20 bg-secondary/5 px-2 py-1 text-xs text-secondary'
              >
                {topic}
              </span>
            ))}
          </div>
        )}

        {/* Repository metrics */}

        <div className='mt-auto space-y-4 pt-6'>
          <div className='flex flex-wrap items-center gap-x-5 gap-y-3 text-xs'>
            <span className='flex items-center gap-2 text-foreground/80'>
              <span
                aria-hidden='true'
                className={`size-2 rounded-full ${languageColor}`}
              />

              {repository.language || "Unknown"}
            </span>

            <span className='flex items-center gap-2 text-muted'>
              <FaStar aria-hidden='true' className='text-warning' />

              {repository.stargazers_count}
            </span>

            <span className='flex items-center gap-2 text-muted'>
              <FaCodeFork aria-hidden='true' className='text-secondary' />

              {repository.forks_count}
            </span>
          </div>

          <div className='space-y-2 border-t border-border pt-4 text-xs text-muted'>
            <p>
              CREATED: {dateFormatter.format(new Date(repository.created_at))}
            </p>

            <p>
              UPDATED: {dateFormatter.format(new Date(repository.updated_at))}
            </p>
          </div>
        </div>
      </div>

      {/* Repository access */}

      <a
        href={repository.html_url}
        target='_blank'
        rel='noopener noreferrer'
        aria-label={`Access ${repository.name} on GitHub`}
        className='flex items-center justify-between gap-3 border-t border-primary/20 bg-primary/5 px-5 py-4 text-xs tracking-widest text-primary transition-colors hover:bg-primary/10'
      >
        <span className='flex items-center gap-2'>
          <FaCode aria-hidden='true' />
          ACCESS_SOURCE
        </span>

        <FaArrowUpRightFromSquare aria-hidden='true' />
      </a>
    </article>
  );
}
