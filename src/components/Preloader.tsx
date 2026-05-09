import { useEffect, useState } from "react";

export function Preloader() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 3300);
    return () => clearTimeout(t);
  }, []);
  if (hidden) return null;
  return (
    <div className="preloader" aria-hidden>
      <div className="preloader__plane">
        <span className="preloader__trail" />
        <svg width="120" height="60" viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* simple stylised airplane facing left */}
          <path d="M118 30c0-2-2-4-5-4H82L62 8h-8l10 18H38l-8-8h-6l4 14-4 14h6l8-8h26L54 56h8l20-18h31c3 0 5-2 5-4s-2-4-5-4z"
                fill="var(--brand-navy)" transform="scale(-1,1) translate(-120,0)"/>
          <circle cx="40" cy="30" r="2" fill="var(--brand-red)" transform="scale(-1,1) translate(-120,0)"/>
        </svg>
      </div>
    </div>
  );
}
