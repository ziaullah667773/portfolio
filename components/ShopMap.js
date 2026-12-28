// The picture in the first screen: three shops connect to Dracarys,
// and Dracarys handles listings, stock and reports.
const TOP = [[62, "Website"], [200, "TikTok Shop"], [338, "Shopee"]];
const BOTTOM = [[62, "Listings"], [200, "Stock, orders"], [338, "Reports"]];

export default function ShopMap() {
  return (
    <svg className="map" viewBox="0 0 400 430" role="img" aria-label="Map: the website, TikTok Shop and Shopee all connect to Dracarys, which handles listings, stock and orders, and reports">
      <path stroke="#22d3ee" d="M62 58V98L160 196V240L62 338V372" />
      <path stroke="#0891b2" d="M200 58V372" />
      <path stroke="#a5f3fc" d="M338 58V98L240 196V240L338 338V372" />
      <rect x="112" y="188" width="176" height="60" rx="30" />
      <text x="200" y="226" style={{ fontSize: 24, fontWeight: 800 }}>Dracarys</text>
      {TOP.map(([x, label]) => (
        <g key={label}><circle cx={x} cy="54" r="11" /><text x={x} y="28">{label}</text></g>
      ))}
      {BOTTOM.map(([x, label]) => (
        <g key={label}><circle cx={x} cy="372" r="11" /><text x={x} y="408">{label}</text></g>
      ))}
    </svg>
  );
}
