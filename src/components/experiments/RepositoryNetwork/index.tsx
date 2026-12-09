import {
  FaGithub,
  FaTriangleExclamation,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

import { getGitHubRepositories } from "@/services/github";

import type { GitHubRepository } from "@/types/github";

import RepositoryExplorer from "../RepositoryExplorer";

export default async function RepositoryNetwork() {
  let repositories: GitHubRepository[] = [];
  let connected = false;

  try {
    repositories = await getGitHubRepositories();
    connected = true;
  } catch (error) {
    console.error(
      "[SOURCE_CODE_NETWORK] GitHub synchronization failed:",
      error,
    );
  }

  return (
    <section
      aria-labelledby='source-network-title'
      className='cyber-panel mt-8'
    >
      {/* Network identification */}

      <div className='flex flex-wrap items-center justify-between gap-4 border-b border-primary/20 bg-primary/5 px-5 py-4'>
        <div className='flex items-center gap-3 text-primary'>
          <FaGithub aria-hidden='true' />

          <h2 id='source-network-title' className='text-sm tracking-widest'>
            SOURCE_CODE_NETWORK
          </h2>
        </div>

        <span
          className={`flex items-center gap-2 text-xs tracking-widest ${
            connected ? "text-primary" : "text-warning"
          }`}
        >
          <span
            aria-hidden='true'
            className={`size-2 rounded-full ${
              connected ? "bg-primary" : "bg-warning"
            }`}
          />

          {connected ? "CONNECTED" : "NETWORK_UNAVAILABLE"}
        </span>
      </div>

      {/* Network information */}

      <div className='flex flex-wrap items-center justify-between gap-5 border-b border-border p-5 sm:p-6'>
        <div className='space-y-2 text-sm'>
          <p className='text-muted'>&gt; External source: GitHub</p>

          <p className={connected ? "text-primary" : "text-warning"}>
            {connected
              ? "> Repository data loaded successfully."
              : "> External connection unavailable."}
          </p>
        </div>

        <a
          href='https://github.com/pauloteixeira01'
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex items-center gap-3 border border-primary/30 px-4 py-3 text-xs tracking-widest text-primary transition-colors hover:bg-primary/10'
        >
          <FaGithub aria-hidden='true' />
          ACCESS_PROFILE
          <FaArrowUpRightFromSquare aria-hidden='true' />
        </a>
      </div>

      {/* Repository explorer */}

      {connected ? (
        <RepositoryExplorer repositories={repositories} />
      ) : (
        <div className='flex flex-col items-center gap-4 p-10 text-center'>
          <FaTriangleExclamation
            aria-hidden='true'
            className='text-4xl text-warning'
          />

          <p className='font-orbitron text-sm tracking-widest text-warning'>
            TRANSMISSION_INTERRUPTED
          </p>

          <p className='max-w-lg text-sm leading-relaxed text-muted'>
            The external source code network is temporarily unavailable. You can
            still explore the laboratory experiments or access the GitHub
            profile directly.
          </p>

          <span className='text-xs tracking-widest text-muted'>
            LOCAL_SYSTEMS_REMAIN_OPERATIONAL_
          </span>
        </div>
      )}
    </section>
  );
}
