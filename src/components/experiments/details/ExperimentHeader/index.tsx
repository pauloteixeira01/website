import { FaFlask, FaMicrochip, FaBrain, FaRobot } from "react-icons/fa6";

import type { Experiment } from "@/types/experiment";

import ExperimentStatus from "../../ExperimentStatus";

type ExperimentHeaderProps = {
  experiment: Experiment;
};

export default function ExperimentHeader({
  experiment,
}: ExperimentHeaderProps) {
  const Icon = experiment.domains.includes("artificial-intelligence")
    ? FaBrain
    : experiment.domains.includes("robotics")
      ? FaRobot
      : FaMicrochip;

  return (
    <header className='cyber-panel'>
      <div className='flex flex-wrap items-center justify-between gap-4 border-b border-secondary/20 bg-secondary/5 px-5 py-4'>
        <div className='flex items-center gap-3 text-sm tracking-widest text-secondary'>
          <FaFlask aria-hidden='true' />
          EXPERIMENT_FILE // {experiment.id}
        </div>

        <ExperimentStatus status={experiment.status} />
      </div>

      <div className='grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_240px]'>
        <div className='min-w-0'>
          <p className='mb-4 text-xs tracking-[0.3em] text-secondary'>
            {"// CLASSIFIED_TECHNOLOGY_RECORD"}
          </p>

          <h1 className='neon-text-cyan font-orbitron text-2xl font-bold leading-relaxed text-secondary sm:text-3xl lg:text-4xl'>
            {experiment.title.toUpperCase()}

            <span aria-hidden='true' className='terminal-cursor'>
              _
            </span>
          </h1>

          <p className='mt-5 max-w-3xl leading-relaxed text-muted'>
            {experiment.description}
          </p>

          <div className='mt-6 flex flex-wrap gap-2'>
            {experiment.domains.map((domain) => (
              <span
                key={domain}
                className='border border-secondary/20 bg-secondary/5 px-3 py-1.5 text-xs tracking-wider text-secondary'
              >
                {domain.replaceAll("-", " ").toUpperCase()}
              </span>
            ))}
          </div>
        </div>

        <div
          aria-hidden='true'
          className='cyber-scanlines relative flex h-52 items-center justify-center overflow-hidden border border-secondary/20 bg-background'
        >
          <div className='relative flex size-36 items-center justify-center border border-secondary/30'>
            <div className='absolute inset-4 rotate-45 border border-secondary/20' />

            <div className='absolute inset-6 rounded-full border border-secondary/30' />

            <Icon className='text-7xl text-secondary drop-shadow-[0_0_20px_rgba(0,217,255,0.5)]' />
          </div>

          <span className='absolute left-3 top-3 text-xs tracking-widest text-secondary/70'>
            SCHEMATIC_VIEW
          </span>

          <span className='absolute bottom-3 right-3 text-xs tracking-widest text-secondary/70'>
            {experiment.id}
          </span>
        </div>
      </div>

      <div className='flex flex-wrap items-center justify-between gap-4 border-t border-secondary/20 px-5 py-3 text-xs tracking-widest text-muted'>
        <span>ACCESS_LEVEL: PUBLIC</span>

        <span className='text-primary'>FILE_DECRYPTED_</span>
      </div>
    </header>
  );
}
