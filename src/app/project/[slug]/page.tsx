import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  FaArrowLeft,
  FaArrowRight,
  FaCode,
  FaFileLines,
  FaGithub,
  FaArrowUpRightFromSquare,
  FaFlask,
} from "react-icons/fa6";

import {
  experiments,
  getExperimentBySlug,
  getOtherExperiments,
} from "@/data/experiments";

import { inter } from "@/shared/fonts";

import ExperimentHeader from "@/components/experiments/details/ExperimentHeader";
import ResearchObjectives from "@/components/experiments/details/ResearchObjectives";
import DevelopmentTimeline from "@/components/experiments/details/DevelopmentTimeline";
import ResearchLogs from "@/components/experiments/details/ResearchLogs";
import ExperimentStatus from "@/components/experiments/ExperimentStatus";

type ExperimentPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return experiments.map((experiment) => ({
    slug: experiment.slug,
  }));
}

export async function generateMetadata({
  params,
}: ExperimentPageProps): Promise<Metadata> {
  const { slug } = await params;

  const experiment = getExperimentBySlug(slug);

  if (!experiment) {
    return {
      title: "Experiment Not Found | My World",
    };
  }

  return {
    title: `${experiment.title} | Underground Lab`,
    description: experiment.description,

    keywords: [...experiment.technologies, ...experiment.domains],

    authors: [{ name: "Paulo Teixeira" }],

    openGraph: {
      title: experiment.title,
      description: experiment.description,
      type: "website",
    },
  };
}

export default async function ExperimentPage({ params }: ExperimentPageProps) {
  const { slug } = await params;

  const experiment = getExperimentBySlug(slug);

  if (!experiment) {
    notFound();
  }

  const otherExperiments = getOtherExperiments(slug);

  return (
    <section className='mx-auto w-full max-w-400 px-5 py-6 lg:px-10 lg:py-8'>
      {/* Return navigation */}

      <Link
        href='/project'
        className='mb-6 inline-flex items-center gap-3 text-sm tracking-widest text-secondary transition-colors hover:text-primary'
      >
        <FaArrowLeft aria-hidden='true' />
        RETURN_TO_LAB
      </Link>

      {/* Experiment header */}

      <ExperimentHeader experiment={experiment} />

      <div className='mx-auto mt-6 grid w-full max-w-7xl items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]'>
        {/* Main experiment content */}

        <div className='min-w-0 space-y-6'>
          <section
            aria-labelledby='experiment-overview-title'
            className='cyber-panel'
          >
            <div className='flex items-center gap-3 border-b border-secondary/20 bg-secondary/5 px-5 py-4 text-secondary'>
              <FaFileLines aria-hidden='true' />

              <h2
                id='experiment-overview-title'
                className='text-sm tracking-widest'
              >
                EXPERIMENT_OVERVIEW
              </h2>
            </div>

            <div
              className={`${inter.className} p-5 leading-relaxed text-foreground sm:p-8`}
            >
              <p>{experiment.overview}</p>
            </div>
          </section>

          <ResearchObjectives objectives={experiment.objectives} />

          <DevelopmentTimeline milestones={experiment.milestones} />

          <ResearchLogs logs={experiment.logs} />
        </div>

        {/* Experiment sidebar */}

        <aside className='min-w-0 space-y-6 lg:sticky lg:top-32'>
          <section
            aria-labelledby='technology-stack-title'
            className='cyber-panel'
          >
            <div className='flex items-center gap-3 border-b border-secondary/20 bg-secondary/5 px-5 py-4 text-secondary'>
              <FaCode aria-hidden='true' />

              <h2
                id='technology-stack-title'
                className='text-sm tracking-widest'
              >
                TECHNOLOGY_STACK
              </h2>
            </div>

            <div className='flex flex-wrap gap-3 p-5'>
              {experiment.technologies.map((technology) => (
                <span
                  key={technology}
                  className='border border-secondary/20 bg-secondary/5 px-3 py-2 text-xs text-secondary'
                >
                  {technology}
                </span>
              ))}
            </div>
          </section>

          {/* External resources */}

          <section
            aria-labelledby='external-resources-title'
            className='cyber-panel'
          >
            <div className='flex items-center gap-3 border-b border-secondary/20 bg-secondary/5 px-5 py-4 text-secondary'>
              <FaArrowUpRightFromSquare aria-hidden='true' />

              <h2
                id='external-resources-title'
                className='text-sm tracking-widest'
              >
                EXTERNAL_RESOURCES
              </h2>
            </div>

            <div className='space-y-3 p-5'>
              {experiment.repositoryUrl && (
                <a
                  href={experiment.repositoryUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center justify-between gap-3 border border-primary/30 px-4 py-3 text-xs tracking-wider text-primary transition-colors hover:bg-primary/10'
                >
                  <span className='flex items-center gap-3'>
                    <FaGithub aria-hidden='true' />
                    SOURCE_CODE
                  </span>

                  <FaArrowUpRightFromSquare aria-hidden='true' />
                </a>
              )}

              {experiment.demoUrl && (
                <a
                  href={experiment.demoUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center justify-between gap-3 border border-secondary/30 px-4 py-3 text-xs tracking-wider text-secondary transition-colors hover:bg-secondary/10'
                >
                  LIVE_DEMONSTRATION
                  <FaArrowUpRightFromSquare aria-hidden='true' />
                </a>
              )}

              {!experiment.repositoryUrl && !experiment.demoUrl && (
                <div className='border border-dashed border-border p-4'>
                  <p className='text-xs tracking-widest text-warning'>
                    ACCESS_RESTRICTED
                  </p>

                  <p className='mt-3 text-sm leading-relaxed text-muted'>
                    No public source code or demonstration is currently
                    available.
                  </p>
                </div>
              )}
            </div>
          </section>
        </aside>
      </div>

      {/* Other experiments */}

      {otherExperiments.length > 0 && (
        <section
          aria-labelledby='other-experiments-title'
          className='cyber-panel mx-auto mt-8 w-full max-w-7xl'
        >
          <div className='flex items-center gap-3 border-b border-secondary/20 bg-secondary/5 px-5 py-4 text-secondary'>
            <FaFlask aria-hidden='true' />

            <h2
              id='other-experiments-title'
              className='text-sm tracking-widest'
            >
              OTHER_EXPERIMENTS
            </h2>
          </div>

          <div className='grid gap-4 p-5 md:grid-cols-2'>
            {otherExperiments.map((item) => (
              <Link
                key={item.id}
                href={`/project/${item.slug}`}
                className='group flex min-w-0 flex-col gap-4 border border-border p-5 transition-colors hover:border-secondary/50 hover:bg-secondary/5'
              >
                <div className='flex flex-wrap items-center justify-between gap-3'>
                  <span className='text-xs tracking-widest text-secondary'>
                    {item.id}
                  </span>

                  <ExperimentStatus status={item.status} />
                </div>

                <h3 className='font-orbitron text-sm leading-relaxed text-foreground'>
                  {item.title}
                </h3>

                <span className='flex items-center justify-between gap-3 text-xs tracking-widest text-secondary'>
                  ACCESS_EXPERIMENT
                  <FaArrowRight
                    aria-hidden='true'
                    className='transition-transform group-hover:translate-x-1'
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Experiment footer */}

      <div className='mx-auto mt-8 flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-secondary/20 py-5 text-xs tracking-widest'>
        <Link
          href='/project'
          className='flex items-center gap-3 text-secondary transition-colors hover:text-primary'
        >
          <FaArrowLeft aria-hidden='true' />
          RETURN_TO_LAB
        </Link>

        <span className='text-muted'>END_OF_EXPERIMENT_FILE_</span>
      </div>
    </section>
  );
}
