import { FaBullseye } from "react-icons/fa6";

type ResearchObjectivesProps = {
  objectives: readonly string[];
};

export default function ResearchObjectives({
  objectives,
}: ResearchObjectivesProps) {
  return (
    <section
      aria-labelledby='research-objectives-title'
      className='cyber-panel'
    >
      <div className='flex items-center gap-3 border-b border-secondary/20 bg-secondary/5 px-5 py-4 text-secondary'>
        <FaBullseye aria-hidden='true' />

        <h2 id='research-objectives-title' className='text-sm tracking-widest'>
          RESEARCH_OBJECTIVES
        </h2>
      </div>

      <ol className='space-y-3 p-5 sm:p-6'>
        {objectives.map((objective, index) => (
          <li
            key={objective}
            className='flex items-start gap-4 border border-border bg-background/70 p-4'
          >
            <span className='shrink-0 font-orbitron text-sm text-secondary'>
              [{String(index + 1).padStart(2, "0")}]
            </span>

            <span className='text-sm leading-relaxed text-foreground'>
              {objective}
            </span>
          </li>
        ))}
      </ol>

      <div className='border-t border-secondary/20 px-5 py-3 text-xs tracking-widest text-muted'>
        OBJECTIVES_REGISTERED: {String(objectives.length).padStart(3, "0")}
      </div>
    </section>
  );
}
