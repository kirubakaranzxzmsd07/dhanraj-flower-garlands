// A marigold: eight petals around a red centre
export default function Logo() {
  return (
    <svg className="logo" viewBox="0 0 32 32" aria-hidden="true">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse key={a} cx="16" cy="7" rx="4" ry="6.5" fill="#f5a00f" transform={`rotate(${a} 16 16)`} />
      ))}
      <circle cx="16" cy="16" r="5" fill="#c2183f" />
    </svg>
  )
}
