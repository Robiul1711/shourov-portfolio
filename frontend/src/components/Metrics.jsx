// Numbers that stand on their own ("50%", "10,000+", "2 hours"), not those inside names such as GPT-4o or OAuth2
const NUMBER = /((?<![\w-])\d[\d,]*(?:\.\d+)?[+%]?(?:\s(?:hours?|minutes?))?(?![\w-]))/

/** Marks the measured results in a sentence without changing its words. */
export default function Metrics({ children }) {
  return children.split(NUMBER).map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-accent-text">{part}</strong> : part))
}
