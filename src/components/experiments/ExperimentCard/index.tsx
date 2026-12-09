import Image from "next/image";
import Link from "next/link";

import {
  FaArrowRight,
  FaMicrochip,
  FaFlask,
  FaCode,
  FaRobot,
  FaBrain,
} from "react-icons/fa6";

import type { Experiment } from "@/types/experiment";

import ExperimentStatus from "../ExperimentStatus";

type ExperimentCardProps = {
  experiment: Experiment;
};

export default function ExperimentCard({ experiment }: ExperimentCardProps) {
  const Icon = experiment.domains.includes("artificial-intelligence")
    ? FaBrain
    : experiment.domains.includes("robotics")
      ? FaRobot
      : FaMicrochip;

  return (
    <article className='cyber-panel group flex h-full min-w-0 flex-col transition-colors hover:border-secondary/50'>
      {/* Experiment identification */}

      <div className='flex flex-wrap items-center justify-between gap-3 border-b border-secondary/20 bg-secondary/5 px-5 py-3'>
        <div className='flex items-center gap-3 text-xs tracking-widest text-secondary'>
          <FaFlask aria-hidden='true' />

          {experiment.id}
        </div>

        <ExperimentStatus status={experiment.status} />
      </div>

      {/* Digital blueprint */}

      <div className='cyber-scanlines relative flex h-52 items-center justify-center overflow-hidden border-b border-secondary/20 bg-black'>
        {experiment.image ? (
          <Image
            src={experiment.image}
            alt=''
            fill
            sizes='(max-width: 767px) 100vw, 50vw'
            className='object-contain p-5'
          />
        ) : (
          <div
            aria-hidden='true'
            className='relative flex size-32 items-center justify-center border border-secondary/30'
          >
            <div className='absolute inset-3 rotate-45 border border-secondary/15' />

            <div className='absolute inset-5 rounded-full border border-secondary/30' />

            <div className='absolute inset-0 border border-secondary/10' />

            <Icon className='text-6xl text-secondary drop-shadow-[0_0_15px_rgba(0,217,255,0.5)]' />
          </div>
        )}

        <div
          aria-hidden='true'
          className='absolute left-4 top-4 space-y-1 text-xs tracking-wider text-secondary/70'
        >
          <p>SCHEMATIC_VIEW</p>
          <p>REF: {experiment.id}</p>
        </div>

        <div
          aria-hidden='true'
          className='absolute bottom-4 right-4 text-xs tracking-widest text-secondary/70'
        >
          BLUEPRINT_01
        </div>

        <span
          aria-hidden='true'
          className='absolute right-3 top-3 size-5 border-r border-t border-secondary'
        />

        <span
          aria-hidden='true'
          className='absolute bottom-3 left-3 size-5 border-b border-l border-secondary'
        />
      </div>

      {/* Experiment information */}

      <div className='flex flex-1 flex-col p-5 sm:p-6'>
        <p className='mb-3 text-xs tracking-widest text-secondary/70'>
          {"// EXPERIMENT_PROFILE"}
        </p>

        <h2 className='font-orbitron text-xl font-bold leading-relaxed text-foreground transition-colors group-hover:text-secondary'>
          {experiment.title}
        </h2>

        <p className='mt-4 text-sm leading-relaxed text-muted'>
          {experiment.description}
        </p>

        {/* Research domains */}

        <div className='mt-5 flex flex-wrap gap-2'>
          {experiment.domains.map((domain) => (
            <span
              key={domain}
              className='border border-secondary/20 bg-secondary/5 px-2 py-1 text-xs text-secondary'
            >
              {domain.replaceAll("-", " ").toUpperCase()}
            </span>
          ))}
        </div>

        {/* Technology stack */}

        <div className='mt-auto pt-6'>
          <div className='mb-3 flex items-center gap-2 text-xs tracking-widest text-muted'>
            <FaCode aria-hidden='true' />
            TECHNOLOGY_STACK
          </div>

          <div className='flex flex-wrap gap-2'>
            {experiment.technologies.map((technology) => (
              <span
                key={technology}
                className='border border-border px-2 py-1 text-xs text-foreground/80'
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Experiment footer */}

      <Link
        href={`/project/${experiment.slug}`}
        aria-label={`Access experiment: ${experiment.title}`}
        className='flex items-center justify-between gap-3 border-t border-secondary/20 bg-secondary/5 px-5 py-4 text-xs tracking-widest text-secondary transition-colors hover:bg-secondary/10'
      >
        <span>ACCESS_EXPERIMENT</span>

        <FaArrowRight
          aria-hidden='true'
          className='transition-transform group-hover:translate-x-1'
        />
      </Link>
    </article>
  );
}
