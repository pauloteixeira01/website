import type { ExperimentStatus as Status } from "@/types/experiment";

type ExperimentStatusProps = {
  status: Status;
};

const statusConfig: Record<
  Status,
  {
    label: string;
    className: string;
    indicator: string;
  }
> = {
  conceptual: {
    label: "CONCEPTUAL",
    className: "border-accent/30 bg-accent/5 text-accent",
    indicator: "bg-accent",
  },

  researching: {
    label: "RESEARCHING",
    className: "border-secondary/30 bg-secondary/5 text-secondary",
    indicator: "bg-secondary",
  },

  "in-progress": {
    label: "IN_PROGRESS",
    className: "border-warning/30 bg-warning/5 text-warning",
    indicator: "bg-warning",
  },

  operational: {
    label: "OPERATIONAL",
    className: "border-primary/30 bg-primary/5 text-primary",
    indicator: "bg-primary shadow-neon-green",
  },

  completed: {
    label: "COMPLETED",
    className: "border-primary/30 bg-primary/5 text-primary",
    indicator: "bg-primary",
  },

  suspended: {
    label: "SUSPENDED",
    className: "border-border bg-surface text-muted",
    indicator: "bg-muted",
  },

  archived: {
    label: "ARCHIVED",
    className: "border-border bg-surface text-muted",
    indicator: "bg-muted/50",
  },
};

export default function ExperimentStatus({ status }: ExperimentStatusProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs tracking-wider ${config.className}`}
    >
      <span
        aria-hidden='true'
        className={`size-2 shrink-0 rounded-full ${config.indicator}`}
      />

      {config.label}
    </span>
  );
}
