import CodeTerminal from "@/components/archives/reader/CodeTerminal";

export default function ProgrammingLogic() {
  return (
    <div className='space-y-10 text-base leading-relaxed text-foreground sm:text-lg'>
      {/* 01 — Introduction */}

      <section className='space-y-4'>
        <h2 id='arc-003-section-1' className='text-2xl font-bold text-primary'>
          Introduction
        </h2>

        <p>
          Programming is often mistaken for learning a programming language.
          Beginners usually ask:
        </p>

        <ul className='list-inside list-disc space-y-1'>
          <li>Should I learn JavaScript?</li>
          <li>Is Python easier?</li>
          <li>Should I start with C++?</li>
        </ul>

        <p>
          These questions miss the real point. Programming languages are only
          tools. The true skill behind software development is learning how to
          describe a solution to a problem so precisely that a computer can
          execute it.
        </p>

        <p>
          That skill is called{" "}
          <strong className='text-secondary'>programming logic</strong>.
        </p>

        <p>
          A programmer is not someone who knows many programming languages. A
          programmer is someone who knows how to solve problems through logical
          sequences of instructions.
        </p>
      </section>

      {/* 02 — What Is Logic? */}

      <section className='space-y-4'>
        <h2 id='arc-003-section-2' className='text-2xl font-bold text-primary'>
          What Is Logic?
        </h2>

        <p>
          Logic is the study of valid reasoning. Every day we use logic without
          realizing it.
        </p>

        <p>Imagine you want to make coffee. You naturally follow a sequence:</p>

        <ol className='list-inside list-decimal space-y-1'>
          <li>Fill the kettle with water.</li>
          <li>Heat the water.</li>
          <li>Place coffee in the filter.</li>
          <li>Pour the hot water.</li>
          <li>Serve the coffee.</li>
        </ol>

        <p>
          If these steps are performed in another order, the result changes.
          Programming works exactly the same way. A computer does not improvise.
          It simply executes instructions in the exact order they were given.
        </p>
      </section>

      {/* 03 — Computers Do Not Think */}

      <section className='space-y-4'>
        <h2 id='arc-003-section-3' className='text-2xl font-bold text-primary'>
          Computers Do Not Think
        </h2>

        <p>
          One of the biggest misconceptions about programming is believing that
          computers understand what we mean. They do not.
        </p>

        <p>Consider this instruction:</p>

        <blockquote className='border-l-4 border-primary bg-primary/5 py-3 pl-4 italic text-muted'>
          Calculate the average grade of a student.
        </blockquote>

        <p>
          To a human, this sentence is enough. To a computer, it is meaningless.
          The computer needs every step explicitly described:
        </p>

        <ol className='list-inside list-decimal space-y-1'>
          <li>Read the first grade.</li>
          <li>Read the second grade.</li>
          <li>Add both values.</li>
          <li>Divide the result by two.</li>
          <li>Display the answer.</li>
        </ol>

        <p>
          Nothing can be omitted. Programming is the art of eliminating
          ambiguity.
        </p>
      </section>

      {/* 04 — Algorithms */}

      <section className='space-y-4'>
        <h2 id='arc-003-section-4' className='text-2xl font-bold text-primary'>
          Algorithms
        </h2>

        <p>
          A logical solution to a problem is called an algorithm. An algorithm
          is a finite sequence of well-defined instructions that transforms an
          input into an expected output.
        </p>

        <div className='space-y-4'>
          <CodeTerminal
            language='input'
            code={`3
5`}
          />

          <CodeTerminal
            language='pseudocode'
            code={`Read the first number
Read the second number
Add them
Display the result`}
          />

          <CodeTerminal language='output' code='8' />
        </div>

        <p>
          Notice that this algorithm does not mention Python, JavaScript, Java,
          or C++. Algorithms exist independently of programming languages.
        </p>
      </section>

      {/* 05 — Programming Languages */}

      <section className='space-y-4'>
        <h2 id='arc-003-section-5' className='text-2xl font-bold text-primary'>
          Programming Languages Are Just Ways to Express Algorithms
        </h2>

        <p>
          Once an algorithm exists, it can be translated into almost any
          programming language.
        </p>

        <CodeTerminal language='javascript' code='const sum = a + b;' />

        <CodeTerminal language='python' code='sum = a + b' />

        <CodeTerminal language='java' code='int sum = a + b;' />

        <p>
          The syntax changes. The logic remains exactly the same. This is why
          experienced programmers can learn new languages much faster than
          beginners.
        </p>
      </section>

      {/* 06 — The Fundamental Building Blocks */}

      <section className='space-y-4'>
        <h2 id='arc-003-section-6' className='text-2xl font-bold text-primary'>
          The Fundamental Building Blocks
        </h2>

        <p>
          Every program, regardless of its size, is built from a small set of
          logical structures.
        </p>

        <h3
          id='arc-003-sequence'
          className='text-xl font-semibold text-secondary'
        >
          Sequence
        </h3>

        <p>Instructions executed one after another.</p>

        <CodeTerminal
          language='pseudocode'
          code={`Read name
Print greeting
End`}
        />

        <h3
          id='arc-003-selection'
          className='text-xl font-semibold text-secondary'
        >
          Selection
        </h3>

        <p>Making decisions.</p>

        <CodeTerminal
          language='pseudocode'
          code={`If age >= 18
  Allow access
Otherwise
  Deny access`}
        />

        <h3
          id='arc-003-repetition'
          className='text-xl font-semibold text-secondary'
        >
          Repetition
        </h3>

        <p>Repeating instructions.</p>

        <CodeTerminal
          language='pseudocode'
          code={`Repeat while there are files remaining
  Process file
End`}
        />

        <p>
          Nearly every computer program ever written is composed of combinations
          of these three structures.
        </p>
      </section>

      {/* 07 — Breaking Down Problems */}

      <section className='space-y-4'>
        <h2 id='arc-003-section-7' className='text-2xl font-bold text-primary'>
          Breaking Down Problems
        </h2>

        <p>
          Beginners often struggle because they try to solve an entire problem
          at once. Experienced programmers do the opposite: they divide large
          problems into smaller ones.
        </p>

        <p>Instead of thinking:</p>

        <blockquote className='border-l-4 border-primary bg-primary/5 py-3 pl-4 italic text-muted'>
          Build an online store.
        </blockquote>

        <p>They think:</p>

        <ul className='list-inside list-disc space-y-1'>
          <li>Register users.</li>
          <li>Display products.</li>
          <li>Add items to cart.</li>
          <li>Calculate total.</li>
          <li>Process payment.</li>
        </ul>

        <p>
          Each small problem has its own algorithm. Software engineering is
          largely the practice of decomposing complexity.
        </p>
      </section>

      {/* 08 — Logic Before Code */}

      <section className='space-y-4'>
        <h2 id='arc-003-section-8' className='text-2xl font-bold text-primary'>
          Logic Before Code
        </h2>

        <p>
          Many people start by memorizing syntax. This usually leads to
          frustration. Instead, begin with questions like:
        </p>

        <ul className='list-inside list-disc space-y-1'>
          <li>What information do I have?</li>
          <li>What information do I need?</li>
          <li>What transformations are required?</li>
          <li>What should happen first?</li>
          <li>What conditions must be checked?</li>
          <li>What should be repeated?</li>
        </ul>

        <p>
          Once these questions are answered, writing code becomes much easier.
        </p>
      </section>

      {/* 09 — Conclusion */}

      <section className='space-y-4'>
        <h2 id='arc-003-section-9' className='text-2xl font-bold text-primary'>
          Conclusion
        </h2>

        <p>
          Programming is not primarily about computers. It is about reasoning. A
          programming language is only a medium through which we communicate our
          reasoning to a machine.
        </p>

        <p>
          The better your logical thinking becomes, the easier every programming
          language will feel.
        </p>

        <p>
          Syntax can be learned in days. Strong programming logic can serve you
          for an entire career.
        </p>
      </section>
    </div>
  );
}
