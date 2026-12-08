export default function ProgrammingLogic() {
  return (
    <div className='text-base sm:text-lg leading-relaxed text-neutral-200 space-y-8 bg-black/60 p-6 sm:rounded-2xl'>
      <section className='space-y-4'>
        <h2 className='text-2xl font-bold text-green-400'>Introduction</h2>

        <p>
          Programming is often mistaken for learning a programming language.
          Beginners usually ask:
        </p>

        <ul className='list-disc list-inside space-y-1'>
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
          <strong className='text-green-300'>programming logic</strong>.
        </p>

        <p>
          A programmer is not someone who knows many programming languages. A
          programmer is someone who knows how to solve problems through logical
          sequences of instructions.
        </p>
      </section>

      <section className='space-y-4'>
        <h2 className='text-2xl font-bold text-green-400'>What Is Logic?</h2>

        <p>
          Logic is the study of valid reasoning. Every day we use logic without
          realizing it.
        </p>

        <p>Imagine you want to make coffee. You naturally follow a sequence:</p>

        <ol className='list-decimal list-inside space-y-1'>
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

      <section className='space-y-4'>
        <h2 className='text-2xl font-bold text-green-400'>
          Computers Do Not Think
        </h2>

        <p>
          One of the biggest misconceptions about programming is believing that
          computers understand what we mean. They do not.
        </p>

        <p>Consider this instruction:</p>

        <blockquote className='border-l-4 border-green-500 pl-4 italic text-neutral-300'>
          Calculate the average grade of a student.
        </blockquote>

        <p>
          To a human, this sentence is enough. To a computer, it is meaningless.
          The computer needs every step explicitly described:
        </p>

        <ol className='list-decimal list-inside space-y-1'>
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

      <section className='space-y-4'>
        <h2 className='text-2xl font-bold text-green-400'>Algorithms</h2>

        <p>
          A logical solution to a problem is called an algorithm. An algorithm
          is a finite sequence of well-defined instructions that transforms an
          input into an expected output.
        </p>

        <div className='space-y-3'>
          <p className='font-semibold text-green-300'>Input:</p>
          <pre className='rounded-xl bg-black/80 p-4 text-sm overflow-x-auto'>
            <code>{`3
5`}</code>
          </pre>

          <p className='font-semibold text-green-300'>Algorithm:</p>
          <pre className='rounded-xl bg-black/80 p-4 text-sm overflow-x-auto'>
            <code>{`Read the first number
Read the second number
Add them
Display the result`}</code>
          </pre>

          <p className='font-semibold text-green-300'>Output:</p>
          <pre className='rounded-xl bg-black/80 p-4 text-sm overflow-x-auto'>
            <code>{`8`}</code>
          </pre>
        </div>

        <p>
          Notice that this algorithm does not mention Python, JavaScript, Java,
          or C++. Algorithms exist independently of programming languages.
        </p>
      </section>

      <section className='space-y-4'>
        <h2 className='text-2xl font-bold text-green-400'>
          Programming Languages Are Just Ways to Express Algorithms
        </h2>

        <p>
          Once an algorithm exists, it can be translated into almost any
          programming language.
        </p>

        <p className='font-semibold text-green-300'>JavaScript</p>
        <pre className='rounded-xl bg-black/80 p-4 text-sm overflow-x-auto'>
          <code>{`const sum = a + b;`}</code>
        </pre>

        <p className='font-semibold text-green-300'>Python</p>
        <pre className='rounded-xl bg-black/80 p-4 text-sm overflow-x-auto'>
          <code>{`sum = a + b`}</code>
        </pre>

        <p className='font-semibold text-green-300'>Java</p>
        <pre className='rounded-xl bg-black/80 p-4 text-sm overflow-x-auto'>
          <code>{`int sum = a + b;`}</code>
        </pre>

        <p>
          The syntax changes. The logic remains exactly the same. This is why
          experienced programmers can learn new languages much faster than
          beginners.
        </p>
      </section>

      <section className='space-y-4'>
        <h2 className='text-2xl font-bold text-green-400'>
          The Fundamental Building Blocks
        </h2>

        <p>
          Every program, regardless of its size, is built from a small set of
          logical structures.
        </p>

        <h3 className='text-xl font-semibold text-green-300'>Sequence</h3>
        <p>Instructions executed one after another.</p>

        <pre className='rounded-xl bg-black/80 p-4 text-sm overflow-x-auto'>
          <code>{`Read name
Print greeting
End`}</code>
        </pre>

        <h3 className='text-xl font-semibold text-green-300'>Selection</h3>
        <p>Making decisions.</p>

        <pre className='rounded-xl bg-black/80 p-4 text-sm overflow-x-auto'>
          <code>{`If age >= 18
  Allow access
Otherwise
  Deny access`}</code>
        </pre>

        <h3 className='text-xl font-semibold text-green-300'>Repetition</h3>
        <p>Repeating instructions.</p>

        <pre className='rounded-xl bg-black/80 p-4 text-sm overflow-x-auto'>
          <code>{`Repeat while there are files remaining
  Process file
End`}</code>
        </pre>

        <p>
          Nearly every computer program ever written is composed of combinations
          of these three structures.
        </p>
      </section>

      <section className='space-y-4'>
        <h2 className='text-2xl font-bold text-green-400'>
          Breaking Down Problems
        </h2>

        <p>
          Beginners often struggle because they try to solve an entire problem
          at once. Experienced programmers do the opposite: they divide large
          problems into smaller ones.
        </p>

        <p>Instead of thinking:</p>

        <blockquote className='border-l-4 border-green-500 pl-4 italic text-neutral-300'>
          Build an online store.
        </blockquote>

        <p>They think:</p>

        <ul className='list-disc list-inside space-y-1'>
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

      <section className='space-y-4'>
        <h2 className='text-2xl font-bold text-green-400'>Logic Before Code</h2>

        <p>
          Many people start by memorizing syntax. This usually leads to
          frustration. Instead, begin with questions like:
        </p>

        <ul className='list-disc list-inside space-y-1'>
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

      <section className='space-y-4'>
        <h2 className='text-2xl font-bold text-green-400'>Conclusion</h2>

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
