import type { Metadata } from "next";
import { Suspense } from "react";
import { FaFlask } from "react-icons/fa6";

import LabHeader from "@/components/experiments/LabHeader";
import LabTelemetry from "@/components/experiments/LabTelemetry";
import ExperimentCard from "@/components/experiments/ExperimentCard";
import RepositoryNetwork from "@/components/experiments/RepositoryNetwork";
import RepositorySkeleton from "@/components/experiments/RepositorySkeleton";

import { experiments, getFeaturedExperiments } from "@/data/experiments";

export const metadata: Metadata = {
  title: "Underground Lab | My World",
  description:
    "An independent experimental laboratory exploring software engineering, artificial intelligence, robotics and emerging technologies.",
};

export const revalidate = 3600;

export default function ProjectPage() {
  const featuredExperiments = getFeaturedExperiments();

  return (
    <section className='mx-auto w-full max-w-400 px-5 py-6 lg:px-10 lg:py-8'>
      {/* Laboratory header */}

      <LabHeader />

      {/* Laboratory statistics */}

      <LabTelemetry experiments={experiments} />

      {/* Featured experiments */}

      <section aria-labelledby='featured-experiments-title' className='mt-8'>
        <div className='mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-secondary/20 pb-4'>
          <div className='flex items-center gap-3 text-secondary'>
            <FaFlask aria-hidden='true' />

            <h2
              id='featured-experiments-title'
              className='text-sm tracking-widest'
            >
              FEATURED_EXPERIMENTS
            </h2>
          </div>

          <span className='text-xs tracking-widest text-muted'>
            RECORDS:{" "}
            <span className='text-secondary'>
              {String(featuredExperiments.length).padStart(3, "0")}
            </span>
          </span>
        </div>

        <div className='grid gap-6 md:grid-cols-2'>
          {featuredExperiments.map((experiment) => (
            <ExperimentCard key={experiment.id} experiment={experiment} />
          ))}
        </div>
      </section>

      {/* External source code network */}

      <Suspense fallback={<RepositorySkeleton />}>
        <RepositoryNetwork />
      </Suspense>

      {/* Laboratory footer */}

      <div className='mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-secondary/20 py-5 text-xs tracking-widest text-muted'>
        <span>
          LAB_STATUS: <span className='text-primary'>OPERATIONAL</span>
        </span>

        <span className='text-secondary/80'>EXPERIMENTATION_NEVER_ENDS_</span>
      </div>
    </section>
  );
}
