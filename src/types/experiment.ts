export type ExperimentStatus =
  | "conceptual"
  | "researching"
  | "in-progress"
  | "operational"
  | "completed"
  | "suspended"
  | "archived";

export type ExperimentDomain =
  | "artificial-intelligence"
  | "robotics"
  | "software-engineering"
  | "automation"
  | "cybersecurity"
  | "electronics"
  | "computer-science"
  | "internet-of-things"
  | "experimental-technology";

export type ExperimentMilestoneStatus = "completed" | "in-progress" | "pending";

export type ExperimentMilestone = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly status: ExperimentMilestoneStatus;
};

export type ExperimentLog = {
  readonly id: string;
  readonly date: string;
  readonly title: string;
  readonly description: string;
};

export type Experiment = {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly overview: string;
  readonly status: ExperimentStatus;
  readonly domains: readonly ExperimentDomain[];
  readonly technologies: readonly string[];
  readonly featured: boolean;
  readonly objectives: readonly string[];
  readonly milestones: readonly ExperimentMilestone[];
  readonly logs: readonly ExperimentLog[];
  readonly repositoryUrl?: string;
  readonly demoUrl?: string;
  readonly image?: string;
};
