import Link from "next/link";
import { HOME_CONTENT } from "@/data/publicContent";
import themeStyles from "@/app/(public)/public-theme.module.css";
import styles from "./MatchdayHero.module.css";

function buildTornPolygon(offset: number): string {
  let seed = 45;
  const points = ["0 0"];
  for (let i = 0; i <= 250; i++) {
    seed = (seed * 16807) % 2147483647;
    const x = (
      96 -
      i * 0.012 +
      Math.sin(i * 0.21) * 0.5 +
      (seed / 2147483647) * 1.45 -
      offset
    ).toFixed(2);
    const y = (i * 0.4).toFixed(1);
    points.push(`${x}% ${y}%`);
  }
  points.push("0 100%");
  return `polygon(${points.join(",")})`;
}

const OUTER_RIP = buildTornPolygon(0);
const INNER_RIP = buildTornPolygon(1.15);

export function MatchdayHero() {
  const { hero } = HOME_CONTENT;

  return (
    <section className={styles.hero} aria-label="Fortune Football Academy introduction">
      <div className={styles.photo}>
        <img
          src="/images/FFA footballers in action.png"
          alt="Young Fortune Football Academy players competing for the ball on the pitch"
          width={1536}
          height={1024}
          fetchPriority="high"
        />
      </div>

      <div className={styles.paper} style={{ clipPath: OUTER_RIP }} aria-hidden="true">
        <div className={styles.paperInner} style={{ clipPath: INNER_RIP }} />
      </div>

      <svg className={styles.grain} aria-hidden="true">
        <filter id="ffa-hero-grain">
          <feTurbulence baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#ffa-hero-grain)" />
      </svg>

      <div className={styles.copy}>
        <div className={styles.meta}>
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="10" r="3" />
            <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
          </svg>
          <span>{hero.location}</span>
        </div>

        <h1 className={styles.headline} aria-label={`${hero.headlineLines[0]} ${hero.headlineLines[1]}`}>
          <svg
            viewBox="0 0 640 210"
            role="presentation"
            aria-hidden="true"
            fontFamily="Impact, 'Arial Narrow', Arial, sans-serif"
            fontSize="94"
            letterSpacing="-2"
          >
            <g transform="skewX(-7)">
              <text x="16" y="88" textLength="462" lengthAdjust="spacingAndGlyphs" fill="var(--ffa-mkt-white)">
                {hero.headlineLines[0]}
              </text>
              <text x="24" y="186" textLength="610" lengthAdjust="spacingAndGlyphs" fill="var(--ffa-mkt-yellow)">
                {hero.headlineLines[1]}
              </text>
            </g>
          </svg>
        </h1>

        <p className={styles.supporting}>{hero.supportingCopy}</p>

        <div className={styles.actions}>
          <Link href={hero.primaryCta.href} className={themeStyles.ffaAngledBtn}>
            {hero.primaryCta.label}
          </Link>
          <Link href={hero.secondaryCta.href} className={styles.secondaryCta}>
            {hero.secondaryCta.label}
          </Link>
        </div>
      </div>

      <svg
        className={styles.play}
        viewBox="0 0 220 120"
        fill="none"
        stroke="var(--ffa-mkt-yellow)"
        strokeWidth="3"
        strokeDasharray="8 6"
        aria-hidden="true"
      >
        <path d="M12 96 Q 90 18 188 46" />
        <circle cx="196" cy="48" r="10" fill="var(--ffa-mkt-yellow)" stroke="none" />
      </svg>
    </section>
  );
}
