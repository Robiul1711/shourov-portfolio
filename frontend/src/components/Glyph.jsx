/** Small animated drawings, one per kind of engineering. Skill groups are matched by name. */
export const kindOf = (name) =>
  [['ai', /\bai\b|agent|llm/i], ['backend', /back/i], ['frontend', /front/i], ['database', /data/i], ['devops', /devops|cloud/i], ['integrations', /integrat/i]]
    .find(([, test]) => test.test(name))?.[0] ?? 'other'

const Line = (props) => <path stroke="rgb(148 163 184 / 0.45)" {...props} />
const Pulse = (props) => <path stroke="var(--accent)" strokeWidth="2" pathLength="1" className="signal" {...props} />

const DRAWINGS = {
  backend: (
    <>
      {[18, 48, 78].map((y, i) => (
        <g key={y}>
          <rect x="14" y={y} width="92" height="22" rx="6" stroke="rgb(148 163 184 / 0.45)" />
          <circle cx="27" cy={y + 11} r="3" fill={i === 1 ? 'var(--color-violet)' : 'var(--accent)'} className="blink" style={{ animationDelay: `${i * -0.8}s` }} />
          <Line d={`M40 ${y + 11}h52`} /><Pulse d={`M40 ${y + 11}h52`} style={{ animationDelay: `${i * -0.7}s` }} />
        </g>
      ))}
    </>
  ),
  frontend: (
    <>
      <rect x="12" y="18" width="96" height="84" rx="9" stroke="rgb(148 163 184 / 0.45)" />
      <Line d="M12 38h96M44 38v64" /><circle cx="23" cy="28" r="2.5" fill="var(--accent)" /><circle cx="32" cy="28" r="2.5" fill="var(--color-violet)" />
      <rect x="53" y="48" width="46" height="20" rx="4" fill="var(--accent)" fillOpacity="0.3" className="blink" />
      <rect x="53" y="76" width="20" height="16" rx="4" fill="var(--color-violet)" fillOpacity="0.5" className="blink [animation-delay:-0.8s]" />
      <rect x="79" y="76" width="20" height="16" rx="4" fill="var(--accent)" fillOpacity="0.3" className="blink [animation-delay:-1.6s]" />
    </>
  ),
  database: (
    <>
      <ellipse cx="60" cy="26" rx="38" ry="12" stroke="var(--accent)" />
      {[50, 74].map((y) => <Line key={y} d={`M22 ${y}c0 7 17 12 38 12s38-5 38-12`} />)}
      <Line d="M22 26v70c0 7 17 12 38 12s38-5 38-12V26" />
      <Pulse d="M22 50c0 7 17 12 38 12s38-5 38-12" /><Pulse d="M22 74c0 7 17 12 38 12s38-5 38-12" style={{ animationDelay: '-1.2s' }} />
    </>
  ),
  devops: (
    <>
      <Line d="M60 60C44 34 14 34 14 60s30 26 46 0 46-26 46 0-30 26-46 0" /><Pulse d="M60 60C44 34 14 34 14 60s30 26 46 0 46-26 46 0-30 26-46 0" strokeWidth="3" />
    </>
  ),
  integrations: (
    <>
      {[[18, 22], [102, 22], [112, 62], [96, 102], [24, 102], [8, 62]].map(([x, y], i) => (
        <g key={i}>
          <Line d={`M60 60L${x} ${y}`} /><Pulse d={`M${x} ${y}L60 60`} style={{ animationDelay: `${i * -0.45}s` }} />
          <circle cx={x} cy={y} r="6" fill="var(--color-page)" stroke={i % 2 ? 'var(--color-violet)' : 'var(--accent)'} />
        </g>
      ))}
      <circle cx="60" cy="60" r="13" fill="var(--color-page)" stroke="var(--accent)" strokeWidth="2" />
    </>
  ),
}
DRAWINGS.other = DRAWINGS.integrations

export default function Glyph({ kind, className }) {
  return <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={`overflow-visible ${className}`}>{DRAWINGS[kind] ?? DRAWINGS.other}</svg>
}
