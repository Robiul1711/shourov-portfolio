/** Section separator: a hairline with a signal running along it. */
export default function Divider() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 40" preserveAspectRatio="none" className="wrap block h-10 overflow-visible" fill="none">
      <path d="M0 8H420L452 32H748L780 8H1200" stroke="var(--color-line)" vectorEffect="non-scaling-stroke" />
      <path d="M0 8H420L452 32H748L780 8H1200" stroke="var(--accent)" vectorEffect="non-scaling-stroke" className="divider-signal" />
    </svg>
  )
}
