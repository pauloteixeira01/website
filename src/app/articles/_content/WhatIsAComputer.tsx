export default function WhatIsAComputer() {
  return (
    <div className='space-y-10 text-base leading-relaxed text-foreground sm:text-lg'>
      {/* 01 — Understanding Computers */}

      <section className='space-y-4'>
        <h2 id='arc-002-section-1' className='text-2xl font-bold text-primary'>
          Understanding Computers
        </h2>

        <p>
          When the first machines capable of performing only calculations were
          invented, they became known as computers, because the word computer
          originally meant “that which computes.” Over time, thanks to extensive
          research and development by engineers and computer scientists, these
          machines evolved to process any type of data, as long as it could be
          represented as binary electrical signals (0 and 1).
        </p>

        <p>
          With this evolution, the word “computer” has broadened in meaning,
          since these machines now do much more than calculate — they process
          all kinds of data. In that sense, a more fitting name might be{" "}
          <strong className='text-secondary'>“data processor.”</strong>
        </p>
      </section>

      {/* 02 — Binary Information */}

      <section className='space-y-4'>
        <h2 id='arc-002-section-2' className='text-2xl font-bold text-primary'>
          Binary Information
        </h2>

        <p>
          Although a computer may appear to manipulate words, images, sounds, or
          even entire virtual worlds, at the deepest level it processes only one
          thing: binary information. Everything that enters or leaves a computer
          — from a simple key press to a high-definition video — is ultimately
          translated into long sequences of zeros and ones.
        </p>

        <p>
          These binary digits, or bits, are the fundamental language of the
          machine.
        </p>

        <p>
          From this minimal alphabet, computers are capable of representing many
          different kinds of data. Numbers, for example, may appear in human
          languages as integers, decimals, or scientific notation, but inside
          the machine they are stored as fixed patterns of bits, interpreted by
          the processor’s arithmetic logic unit.
        </p>

        <p>
          Text is equally numerical: every character, from the letter “A” to a
          symbol like “%”, corresponds to a code defined by standards such as
          ASCII or Unicode. Images follow the same principle. A picture is
          nothing more than a grid of pixels, each pixel represented by
          numerical values describing color and brightness.
        </p>

        <p>
          Audio is processed as thousands of numerical samples per second,
          describing how a sound wave varies over time. Videos combine both:
          sequences of frames plus a soundtrack, all encoded as numbers.
        </p>

        <p>
          What appears diverse to humans becomes uniform to the machine. Whether
          it is performing a mathematical calculation, analyzing a photograph,
          or transmitting a message across the internet, the computer deals with
          everything as structured numerical data.
        </p>

        <p>
          Higher-level abstractions — strings, lists, objects, or entire files —
          are conveniences created for us. Internally, the computer only
          manipulates electrical states that correspond to bits, arranging and
          transforming them according to precise logical rules.
        </p>

        <p>
          Understanding this principle is essential because it reveals both the
          power and the simplicity of computation. A computer is not intelligent
          by itself; it is a system capable of recognizing patterns of bits,
          applying operations to them, and producing new patterns in response.
        </p>

        <p>
          Yet, from this simple foundation, emerges the extraordinary
          versatility that defines modern technology: digital art, social
          networks, artificial intelligence, scientific simulations, and almost
          everything we experience through a screen.
        </p>
      </section>

      {/* 03 — Types of Data */}

      <section className='space-y-6'>
        <h2 id='arc-002-section-3' className='text-2xl font-bold text-primary'>
          Types of Data
        </h2>

        <p>Types of data that a computer can process:</p>

        {/* Numerical data */}

        <div className='space-y-4'>
          <h3
            id='arc-002-numerical-data'
            className='text-xl font-semibold text-secondary'
          >
            Numerical Data
          </h3>

          <p className='font-semibold'>Integers</p>

          <ul className='list-inside list-disc space-y-2'>
            <li>-3, -2, -1, 0, 1, 2, 3</li>
            <li>Used for counting, array indices, records and addresses.</li>
          </ul>

          <p className='font-semibold'>Floating-point numbers</p>

          <ul className='list-inside list-disc space-y-2'>
            <li>3.14, -0.001, 2.71828</li>
            <li>
              They represent values with decimal places, physical measurements
              and scientific calculations.
            </li>
          </ul>
        </div>

        {/* Boolean data */}

        <div className='space-y-4'>
          <h3
            id='arc-002-boolean-data'
            className='text-xl font-semibold text-secondary'
          >
            Logical / Boolean Data
          </h3>

          <p>They represent only two possibilities:</p>

          <ul className='list-inside list-disc space-y-2'>
            <li>True / False or 1 / 0</li>
            <li>
              Used in conditions, decisions, comparisons and control logic.
            </li>
          </ul>
        </div>

        {/* Textual data */}

        <div className='space-y-4'>
          <h3
            id='arc-002-textual-data'
            className='text-xl font-semibold text-secondary'
          >
            Textual Data
          </h3>

          <p className='font-semibold'>Individual characters (char)</p>

          <p>Represented via tables such as ASCII or Unicode.</p>

          <p className='font-semibold'>Character sequences (strings)</p>

          <p>
            Full text: words, phrases and documents. Text is converted into
            numbers (character codes), and only then does it become bits.
          </p>
        </div>

        {/* Image data */}

        <div className='space-y-4'>
          <h3
            id='arc-002-image-data'
            className='text-xl font-semibold text-secondary'
          >
            Image Data
          </h3>

          <p>
            Includes photos, drawings, pixels, colors and transparency. The
            computer processes images converted into:
          </p>

          <ul className='list-inside list-disc space-y-2'>
            <li>A matrix of pixels.</li>
            <li>
              Each pixel represented by numerical values (RGB, RGBA, etc.).
            </li>
          </ul>
        </div>

        {/* Audio data */}

        <div className='space-y-4'>
          <h3
            id='arc-002-audio-data'
            className='text-xl font-semibold text-secondary'
          >
            Audio Data
          </h3>

          <p>Sound is converted into:</p>

          <ul className='list-inside list-disc space-y-2'>
            <li>
              Numerical samples (e.g., 44,100 per second), each sample
              representing the intensity of the sound.
            </li>

            <li>These are analog signals transformed into digital values.</li>
          </ul>
        </div>

        {/* Video data */}

        <div className='space-y-4'>
          <h3
            id='arc-002-video-data'
            className='text-xl font-semibold text-secondary'
          >
            Video Data
          </h3>

          <p>A video is nothing more than:</p>

          <ul className='list-inside list-disc space-y-2'>
            <li>Image sequences (frames).</li>
            <li>Synchronized audio.</li>
            <li>Metadata.</li>
          </ul>

          <div className='border-l-4 border-secondary bg-secondary/5 p-4'>
            <p className='mb-2 font-sharetech text-sm tracking-widest text-secondary'>
              {"// METADATA"}
            </p>

            <p>
              Metadata is information that describes, defines, or provides
              context to other data, allowing systems, databases, APIs and
              applications to understand, organize and manipulate that data
              efficiently.
            </p>
          </div>
        </div>

        {/* Structured data */}

        <div className='space-y-4'>
          <h3
            id='arc-002-structured-data'
            className='text-xl font-semibold text-secondary'
          >
            Structured / Complex Data
          </h3>

          <p>These are compositions of the basic types:</p>

          <ul className='list-inside list-disc space-y-2'>
            <li>Lists</li>
            <li>Arrays</li>
            <li>Objects</li>
            <li>Records</li>
            <li>JSON and XML files</li>
            <li>Databases</li>
          </ul>
        </div>

        {/* Network data */}

        <div className='space-y-4'>
          <h3
            id='arc-002-network-data'
            className='text-xl font-semibold text-secondary'
          >
            Network Data / Communication
          </h3>

          <p>Network packets containing:</p>

          <ul className='list-inside list-disc space-y-2'>
            <li>Headers</li>
            <li>Addresses</li>
            <li>Content</li>
          </ul>
        </div>

        <blockquote className='border-l-4 border-primary bg-primary/5 p-5 italic text-foreground'>
          In short: everything becomes bits. Data types are infinitely diverse,
          but they are all represented by binary numbers.
        </blockquote>
      </section>

      {/* 04 — Hardware and Software */}

      <section className='space-y-4'>
        <h2 id='arc-002-section-4' className='text-2xl font-bold text-primary'>
          Hardware and Software
        </h2>

        <h3 className='text-xl font-semibold text-secondary'>Hardware</h3>

        <p>The hardware only handles:</p>

        <ul className='list-inside list-disc space-y-2'>
          <li>Additions</li>
          <li>Subtractions</li>
          <li>Comparisons</li>
          <li>Logical operations</li>
        </ul>

        <h3 className='text-xl font-semibold text-secondary'>Software</h3>

        <p>
          The software creates layers of abstraction that transform bits into:
        </p>

        <ul className='list-inside list-disc space-y-2'>
          <li>Text</li>
          <li>Images</li>
          <li>Video</li>
          <li>Audio</li>
          <li>Complex structures</li>
          <li>Artificial intelligence</li>
        </ul>
      </section>

      {/* 05 — A Brief History of Computing */}

      <section className='space-y-4'>
        <h2 id='arc-002-section-5' className='text-2xl font-bold text-primary'>
          A Brief History of Computing
        </h2>

        <p>
          The history of computing is the history of humanity’s attempt to
          extend its own intellectual abilities. Long before the invention of
          modern machines, people created tools to aid calculation: the abacus,
          used for thousands of years, allowed faster arithmetic; centuries
          later, mechanical devices such as Pascal’s calculator and Leibniz’s
          stepped reckoner automated addition, subtraction, multiplication, and
          division.
        </p>

        <p>
          These early machines were limited, but they revealed an important
          idea: that mechanical processes could imitate mental ones.
        </p>

        <p>
          A major conceptual leap occurred in the 19th century with Charles
          Babbage’s designs for the Analytical Engine. Although never completed,
          it introduced the foundations of modern computing: a memory to store
          numbers, a processor to manipulate them, and a system of punched cards
          to supply instructions.
        </p>

        <p>
          The Analytical Engine was not merely a calculator — it was a
          programmable machine. Ada Lovelace, who wrote detailed notes about the
          device, is often considered the first computer programmer, recognizing
          that such a machine could operate not only on numbers but on any
          symbol representable in a formal system.
        </p>

        <p>
          The 20th century transformed these theoretical ideas into practical
          technology. During World War II, machines such as the British Colossus
          and the American ENIAC marked the arrival of electronic computing.
        </p>

        <p>
          They replaced gears and levers with vacuum tubes, enabling
          calculations thousands of times faster than their mechanical
          predecessors. Still enormous and fragile, these early computers were
          specialized instruments built for military or scientific purposes.
        </p>

        <p>
          The invention of the transistor in 1947, followed by the integrated
          circuit in 1958, changed everything. Computers became smaller, faster,
          cheaper, and far more reliable.
        </p>

        <p>
          What once filled entire rooms could now fit on desks, and eventually
          in pockets. By the 1970s and 1980s, personal computers began to appear
          in homes and schools, making digital technology accessible to ordinary
          people for the first time.
        </p>

        <p>
          The final decades of the century and the beginning of the next brought
          two revolutions: the rise of the internet and the emergence of
          powerful mobile devices. Information that was once isolated on
          individual machines flowed freely across global networks.
        </p>

        <p>
          Smartphones placed computing and communication tools into billions of
          hands, reshaping everyday life. Computing is no longer a specialized
          activity — it has become an invisible infrastructure that supports
          modern society.
        </p>

        <p>
          From ancient counting tools to quantum processors, the history of
          computing shows a steady movement toward abstraction, automation, and
          universality. Each generation of machines expands what is possible,
          not by replacing human thought, but by extending it.
        </p>
      </section>

      {/* 06 — Why Binary? */}

      <section className='space-y-4'>
        <h2 id='arc-002-section-6' className='text-2xl font-bold text-primary'>
          Why Binary?
        </h2>

        <p>
          At first glance, it may seem arbitrary that computers rely on binary —
          a system built from only two symbols, 0 and 1. After all, humans are
          accustomed to richer alphabets: the ten digits of the decimal system,
          the letters of written language, and countless symbols used in
          mathematics and art.
        </p>

        <p>
          Yet binary is not a limitation; it is a fundamental strength of
          digital technology. Computers use binary not because it is simple for
          us, but because it is ideal for machines.
        </p>

        <p>
          The physical world inside a computer is governed by electricity.
          Electronic circuits must distinguish between different states to
          represent information, and the most reliable way to do this is by
          recognizing only two: a high voltage or a low voltage, a closed
          circuit or an open one.
        </p>

        <p>
          With just two clearly separated states, the chances of
          misinterpretation caused by noise, heat, or interference are
          drastically reduced. In this environment, binary emerges as the safest
          and most stable foundation for storing and manipulating information.
        </p>

        {/* Binary visualization */}

        <div className='border border-primary/30 bg-black p-6 text-center'>
          <p className='mb-6 font-sharetech text-xs tracking-[0.3em] text-muted'>
            BINARY_STATE_REPRESENTATION
          </p>

          <div className='grid grid-cols-2 gap-4'>
            <div className='border border-border bg-surface p-4 sm:p-6'>
              <span className='font-orbitron text-4xl font-bold text-muted sm:text-5xl'>
                0
              </span>

              <p className='mt-4 font-sharetech text-sm tracking-widest text-muted'>
                LOW
              </p>
            </div>

            <div className='border border-primary/40 bg-primary/5 p-4 sm:p-6'>
              <span className='neon-text font-orbitron text-4xl font-bold sm:text-5xl'>
                1
              </span>

              <p className='mt-4 font-sharetech text-sm tracking-widest text-primary'>
                HIGH
              </p>
            </div>
          </div>

          <p className='mt-6 font-sharetech text-xs tracking-wider text-secondary'>
            TWO_STATES // INFINITE_POSSIBILITIES
          </p>
        </div>

        <p>
          But binary is more than an engineering convenience. It is deeply
          connected to the logic of computation itself. Every operation
          performed by a computer — every comparison, every decision, every
          arithmetic step — can be expressed using Boolean logic, a mathematical
          system built on true and false values.
        </p>

        <p>
          Binary digits map perfectly onto this logic, allowing circuits to be
          designed as physical embodiments of mathematical rules. Complex
          programs, no matter how sophisticated, are ultimately vast
          combinations of simple logical operations.
        </p>

        <p>
          Binary also enables universality. With only two symbols, any kind of
          data can be encoded: numbers, letters, colors, sound waves, and even
          entire virtual worlds.
        </p>

        <p>
          What seems diverse to us becomes uniform to the machine, because
          binary serves as a common language that bridges the gap between
          abstract ideas and physical signals. Once information is represented
          in bits, it can be transformed, stored, transmitted, and combined in
          endlessly flexible ways.
        </p>

        <p>
          In essence, computers use binary because it aligns perfectly with both
          the physics of electronics and the mathematics of logic. It is the
          simplest possible foundation that can support the vast complexity of
          modern computation.
        </p>

        <blockquote className='border-l-4 border-primary bg-primary/5 p-5 italic text-foreground'>
          From a pair of symbols — 0 and 1 — emerges the entire digital
          universe.
        </blockquote>
      </section>
    </div>
  );
}
