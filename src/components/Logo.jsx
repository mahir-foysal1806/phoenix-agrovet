export default function Logo({ light = false, compact = false }) {
  return <div className={`brand-lockup ${light ? 'brand-light' : ''}`}>
    <div className="brand-mark"><img src="/logo.svg" alt="Phoenix Agrovet phoenix emblem"/></div>
    <div className="brand-copy">
      <strong>PHOENIX <span>AGROVET</span></strong>
      {!compact && <small>HEALTHY ANIMAL · HEALTHY LIFE</small>}
    </div>
  </div>
}
