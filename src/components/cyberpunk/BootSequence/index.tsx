const bootMessages = [
  "Initializing system...",
  "Loading neural interface...",
  "Establishing connection...",
  "Access granted.",
];

export default function BootSequence() {
  return (
    <div className='space-y-2 border-l border-primary/30 pl-4 text-sm'>
      {bootMessages.map((message, index) => {
        const isLastMessage = index === bootMessages.length - 1;

        return (
          <p
            key={message}
            className={`boot-message ${
              isLastMessage ? "text-primary" : "text-muted"
            }`}
            style={{
              animationDelay: `${index * 450}ms`,
            }}
          >
            <span className='mr-2 text-primary' aria-hidden='true'>
              &gt;
            </span>

            {message}
          </p>
        );
      })}
    </div>
  );
}
