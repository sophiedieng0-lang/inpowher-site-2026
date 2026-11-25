interface MarqueeProps {
  items: string[];
}

/** Bandeau noir incliné qui défile — signature Business Strategiste. */
export default function Marquee({ items }: MarqueeProps) {
  const ligne = (
    <>
      {items.map((it, i) => (
        <span key={i} className="flex items-center shrink-0" style={{ gap: 60, paddingRight: 60 }}>
          <span style={{ fontSize: "1.05rem", fontWeight: 600, whiteSpace: "nowrap" }}>{it}</span>
          <span className="ip-serif" style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.2rem", lineHeight: 1 }}>
            ·
          </span>
        </span>
      ))}
    </>
  );

  return (
    <div className="ip-marquee" aria-hidden>
      <div className="ip-marquee-track">
        <div className="flex shrink-0">{ligne}</div>
        <div className="flex shrink-0">{ligne}</div>
      </div>
    </div>
  );
}
