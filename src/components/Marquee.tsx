const items = [
  'SOUND FOR THE SPACES BETWEEN',
  'SMALL ROOMS. UNDERGROUND MUSIC.',
  'MARRAKECH / MOROCCO',
  'THE FREQUENCY SOCIETY',
];

export function Marquee() {
  const sequence = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {sequence.map((item, index) => (
          <span className="marquee__item" key={`${item}-${index}`}>
            {item}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
