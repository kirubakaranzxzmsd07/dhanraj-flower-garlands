// Dhanraj logo: a temple gopuram inside a marigold
const PETALS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
const TOWER =
  'M14.5 36H33.5V34.4H32.6L31.6 31.4H32.4V30H31L30 27H30.8V25.6H29.4L28.6 23H29.2V21.8H27.9L27.3 19.6H27.9V18.5H20.1V19.6H20.7L20.1 21.8H18.8V23H19.4L18.6 25.6H17.2V27H18L17 30H15.6V31.4H16.4L15.4 34.4H14.5Z' +
  'M19.6 18.5V17.2Q24 12.6 28.4 17.2V18.5Z'

export default function Logo() {
  return (
    <svg className="logo" viewBox="0 0 48 48" aria-hidden="true">
      {PETALS.map((a, i) => (
        <ellipse key={a} cx="24" cy="6.2" rx="4.6" ry="6.4" fill={i % 2 ? '#ffb000' : '#f06a00'} transform={`rotate(${a} 24 24)`} />
      ))}
      <circle cx="24" cy="24" r="15.6" fill="#2b1114" />
      <path d={TOWER} fill="#f5c04a" />
      <path d="M22.4 36V33A1.6 1.6 0 0 1 25.6 33V36Z" fill="#2b1114" />
      <circle cx="22" cy="14.6" r="0.9" fill="#f5c04a" />
      <circle cx="24" cy="13.6" r="1" fill="#f5c04a" />
      <circle cx="26" cy="14.6" r="0.9" fill="#f5c04a" />
    </svg>
  )
}
