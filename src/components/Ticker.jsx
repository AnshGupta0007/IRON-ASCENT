const ITEMS = [
  'EVOLVE OR REPEAT',
  'DISCIPLINE CREATES POWER',
  'ASCEND BEYOND LIMITS',
  'FORGE YOUR NEXT FORM',
  'IRON NEVER LIES',
  'OBSESSION IS A STRATEGY',
  'NO SHORTCUTS. NO EXCUSES',
  'THE BODY ACHIEVES WHAT THE MIND BELIEVES',
]

export default function Ticker() {
  const doubled = [...ITEMS, ...ITEMS]
  return (
    <div className="ticker">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span className="ticker-item" key={i}>{item}</span>
        ))}
      </div>
    </div>
  )
}
