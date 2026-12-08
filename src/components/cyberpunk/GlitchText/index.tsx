type GlitchTextProps = {
  text: string;
  className?: string;
};

export default function GlitchText({ text, className = "" }: GlitchTextProps) {
  return (
    <span className={`glitch-text ${className}`}>
      <span>{text}</span>

      <span aria-hidden='true' className='glitch-layer glitch-layer-primary'>
        {text}
      </span>

      <span aria-hidden='true' className='glitch-layer glitch-layer-secondary'>
        {text}
      </span>
    </span>
  );
}
