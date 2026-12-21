// Animated peacock feather for the hero. CSS-only: it draws itself, then sways gently.
export default function Feather({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const timing = { animationDelay: `${delay}s` };
  return (
    <svg viewBox="0 0 120 400" fill="none" aria-hidden="true" className={className}>
      <g className="sway" style={timing}>
        {/* Shaft */}
        <path pathLength={1} className="draw" style={timing} d="M60 400 C58 300 62 200 60 110" stroke="#D4AF37" strokeWidth="1.5" />
        {/* Barbs */}
        {[150, 190, 230, 270, 310, 350].map((y, i) => (
          <g key={y} className="fade-in" style={{ animationDelay: `${delay + 1 + i * 0.1}s` }}>
            <path d={`M60 ${y} C40 ${y - 20} 25 ${y - 30} 15 ${y - 50}`} stroke="#0A9396" strokeWidth="0.8" opacity="0.7" />
            <path d={`M60 ${y} C80 ${y - 20} 95 ${y - 30} 105 ${y - 50}`} stroke="#0A9396" strokeWidth="0.8" opacity="0.7" />
          </g>
        ))}
        {/* Eye */}
        <ellipse pathLength={1} className="draw" style={timing} cx="60" cy="80" rx="34" ry="52" stroke="#D4AF37" strokeWidth="1.5" />
        <ellipse pathLength={1} className="draw" style={timing} cx="60" cy="84" rx="20" ry="32" stroke="#0A9396" strokeWidth="2" />
        <ellipse className="fade-in" style={{ animationDelay: `${delay + 1.4}s` }} cx="60" cy="88" rx="9" ry="15" fill="#005F73" stroke="#D4AF37" />
      </g>
    </svg>
  );
}
