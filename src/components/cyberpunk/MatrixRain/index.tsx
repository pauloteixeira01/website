const characters = "01ABCDEF23456789";

const columns = Array.from({ length: 32 }, (_, index) => ({
  id: index,
  left: `${(index / 32) * 100}%`,
  duration: `${12 + (index % 7) * 3}s`,
  delay: `${-((index * 7) % 24)}s`,
  opacity: 0.15 + (index % 4) * 0.08,
  content: Array.from(
    { length: 24 },
    (_, row) => characters[(index * 7 + row * 3) % characters.length],
  ),
}));

export default function MatrixRain() {
  return (
    <div className='matrix-rain' aria-hidden='true'>
      {columns.map((column) => (
        <div
          key={column.id}
          className='matrix-column'
          style={{
            left: column.left,
            animationDuration: column.duration,
            animationDelay: column.delay,
            opacity: column.opacity,
          }}
        >
          {column.content.map((character, index) => (
            <span key={index}>{character}</span>
          ))}
        </div>
      ))}
    </div>
  );
}
