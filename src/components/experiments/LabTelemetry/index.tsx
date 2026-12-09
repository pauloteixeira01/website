import {
  FaFlask,
  FaMicrochip,
  FaCircleCheck,
  FaMagnifyingGlass,
  FaChartSimple,
} from "react-icons/fa6";

import type { Experiment } from "@/types/experiment";

type LabTelemetryProps = {
  experiments: readonly Experiment[];
};

export default function LabTelemetry({ experiments }: LabTelemetryProps) {
  const metrics = [
    {
      label: "TOTAL_EXPERIMENTS",
      value: experiments.length,
      icon: FaFlask,
      color: "text-secondary",
    },
    {
      label: "IN_PROGRESS",
      value: experiments.filter(
        (experiment) => experiment.status === "in-progress",
      ).length,
      icon: FaMicrochip,
      color: "text-warning",
    },
    {
      label: "OPERATIONAL",
      value: experiments.filter(
        (experiment) => experiment.status === "operational",
      ).length,
      icon: FaCircleCheck,
      color: "text-primary",
    },
    {
      label: "RESEARCHING",
      value: experiments.filter(
        (experiment) => experiment.status === "researching",
      ).length,
      icon: FaMagnifyingGlass,
      color: "text-accent",
    },
  ];

  return (
    <section aria-label='Laboratory telemetry' className='cyber-panel mt-5'>
      <div className='flex items-center gap-3 border-b border-secondary/20 bg-secondary/5 px-5 py-3 text-xs tracking-widest text-secondary'>
        <FaChartSimple aria-hidden='true' />
        LAB_TELEMETRY
      </div>

      <dl className='grid grid-cols-2 gap-px bg-border lg:grid-cols-4'>
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.label}
              className='flex min-w-0 flex-col gap-3 bg-background p-4 sm:p-6'
            >
              <dt className='flex flex-wrap items-center gap-2 text-xs tracking-wider text-muted'>
                <Icon aria-hidden='true' className={metric.color} />

                {metric.label}
              </dt>

              <dd
                className={`font-orbitron text-3xl font-bold sm:text-4xl ${metric.color}`}
              >
                {String(metric.value).padStart(3, "0")}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className='flex flex-wrap items-center justify-between gap-3 border-t border-secondary/15 px-5 py-3 text-xs tracking-wider text-muted'>
        <span>DATA_SOURCE: LOCAL_REGISTRY</span>

        <span className='text-primary'>TELEMETRY_READY_</span>
      </div>
    </section>
  );
}
