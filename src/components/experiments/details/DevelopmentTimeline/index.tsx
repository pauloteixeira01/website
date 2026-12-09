import {
  FaCodeBranch,
  FaCircleCheck,
  FaCircleDot,
  FaRegCircle,
} from "react-icons/fa6";

import type {
  ExperimentMilestone,
  ExperimentMilestoneStatus,
} from "@/types/experiment";

type DevelopmentTimelineProps = {
  milestones: readonly ExperimentMilestone[];
};

const statusConfig = {
  completed: {
    label: "COMPLETED",
    color: "text-primary",
    icon: FaCircleCheck,
  },

  "in-progress": {
    label: "IN_PROGRESS",
    color: "text-warning",
    icon: FaCircleDot,
  },

  pending: {
    label: "PENDING",
    color: "text-muted",
    icon: FaRegCircle,
  },
} satisfies Record<
  ExperimentMilestoneStatus,
  {
    label: string;
    color: string;
    icon: React.ComponentType<{
      className?: string;
    }>;
  }
>;

export default function DevelopmentTimeline({
  milestones,
}: DevelopmentTimelineProps) {
  const completed = milestones.filter(
    (milestone) => milestone.status === "completed",
  ).length;

  const progress =
    milestones.length > 0
      ? Math.round((completed / milestones.length) * 100)
      : 0;

  return (
    <section
      aria-labelledby='development-timeline-title'
      className='cyber-panel'
    >
      <div className='flex items-center gap-3 border-b border-secondary/20 bg-secondary/5 px-5 py-4 text-secondary'>
        <FaCodeBranch aria-hidden='true' />

        <h2 id='development-timeline-title' className='text-sm tracking-widest'>
          DEVELOPMENT_TIMELINE
        </h2>
      </div>

      {/* Milestone completion */}

      <div className='border-b border-border p-5 sm:p-6'>
        <div className='mb-3 flex flex-wrap items-center justify-between gap-3 text-xs tracking-widest'>
          <span className='text-muted'>MILESTONE_COMPLETION</span>

          <span className='text-primary'>{progress}%</span>
        </div>

        <div
          role='progressbar'
          aria-label='Completed milestones'
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className='h-2 overflow-hidden border border-primary/20 bg-background'
        >
          <div
            className='h-full bg-primary shadow-neon-green'
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className='mt-3 text-xs text-muted'>
          {completed} of {milestones.length} milestones completed.
        </p>
      </div>

      {/* Timeline */}

      <ol className='p-5 sm:p-6'>
        {milestones.map((milestone, index) => {
          const config = statusConfig[milestone.status];
          const Icon = config.icon;

          return (
            <li
              key={milestone.id}
              className='relative flex gap-5 pb-8 last:pb-0'
            >
              {index < milestones.length - 1 && (
                <span
                  aria-hidden='true'
                  className='absolute bottom-0 left-[9px] top-5 w-px bg-border'
                />
              )}

              <div
                aria-hidden='true'
                className={`relative z-10 shrink-0 bg-surface ${config.color}`}
              >
                <Icon className='size-5' />
              </div>

              <div className='min-w-0 flex-1'>
                <div className='flex flex-wrap items-center justify-between gap-3'>
                  <h3 className='font-orbitron text-sm leading-relaxed text-foreground'>
                    {milestone.title}
                  </h3>

                  <span className={`text-xs tracking-widest ${config.color}`}>
                    {config.label}
                  </span>
                </div>

                <p className='mt-3 text-sm leading-relaxed text-muted'>
                  {milestone.description}
                </p>

                <p className='mt-3 text-xs tracking-wider text-secondary/60'>
                  REF: {milestone.id}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className='border-t border-secondary/20 px-5 py-3 text-xs tracking-widest text-muted'>
        DEVELOPMENT_TRACKING_ACTIVE_
      </div>
    </section>
  );
}
