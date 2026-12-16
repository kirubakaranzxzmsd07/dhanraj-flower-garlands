// A line drawing of a temple gopuram: a gateway, nine tiers with small
// arched niches, a barrel roof and a row of kalasams on top.
function draw() {
  const p = ['M60 640 V500 H340 V640', 'M172 640 V566 A28 28 0 0 1 228 566 V640']
  let y = 500
  for (let i = 0; i < 9; i++) {
    const w = 290 - i * 19
    const h = 36 - i * 1.1
    const x = 200 - w / 2
    p.push(`M${x - 7} ${y} H${x + w + 7} V${y - 6} H${x - 7} Z`)
    p.push(`M${x} ${y - 6} L${x + 5} ${y - h} M${x + w} ${y - 6} L${x + w - 5} ${y - h}`)
    const count = Math.floor(w / 26)
    const step = (w - 16) / count
    for (let k = 0; k < count; k++) {
      const nx = x + 8 + k * step + step / 2
      p.push(`M${nx - 5} ${y - 9} V${y - h * 0.62} A5 5 0 0 1 ${nx + 5} ${y - h * 0.62} V${y - 9}`)
    }
    y -= h
  }
  p.push(`M128 ${y} H272 M136 ${y} V${y - 18} Q200 ${y - 62} 264 ${y - 18} V${y}`)
  p.push(`M136 ${y - 18} q-16 -2 -14 -18 M264 ${y - 18} q16 -2 14 -18`)
  for (let k = 0; k < 7; k++) {
    const kx = 152 + k * 16
    const ky = y - 18 - Math.sin(((k + 0.5) / 7) * Math.PI) * 26
    p.push(`M${kx - 5} ${ky} Q${kx} ${ky - 16} ${kx + 5} ${ky} Z M${kx} ${ky - 12} V${ky - 20}`)
  }
  return p.join(' ')
}

const path = draw()

export default function Gopuram({ className }) {
  return (
    <svg className={className} viewBox="0 0 400 640" fill="none" stroke="currentColor" aria-hidden="true">
      <path d={path} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
