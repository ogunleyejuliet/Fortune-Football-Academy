import { useCallback, useEffect, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FoundationPage, FoundationSection } from "./FoundationLayout";
import { getBreakpointTokens, getTypographySpecs, type TypographySpec } from "./foundationData";

type BreakpointKey = "mobile" | "tablet" | "desktop";

interface ActiveBreakpointInfo {
  key: BreakpointKey;
  label: string;
  width: number;
}

interface MeasuredTypography {
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  lineHeight: string;
  letterSpacing: string;
  matches: boolean;
  mismatchDetails: string[];
  fontsStatus: string;
}

const breakpoints = Object.fromEntries(
  getBreakpointTokens().map(({ name, value }) => [name, value]),
);

const queries = (["large", "desktop", "tablet"] as const).map((name) => ({
  name,
  query: "(min-width: " + breakpoints[name] + ")",
}));

function getActiveBreakpoint(): ActiveBreakpointInfo {
  const width = window.innerWidth;
  const active = queries.find(({ query }) => window.matchMedia(query).matches);
  if (!active) return { key: "mobile", label: `Mobile (${width}px)`, width };
  const { name } = active;
  const title = name === "large" ? "Large / Desktop" : name === "desktop" ? "Desktop" : "Tablet";
  return {
    key: name === "large" ? "desktop" : name,
    label: `${title} (${width}px >= ${breakpoints[name]})`,
    width,
  };
}

function parsePx(value: string): number | null {
  if (value === "normal") return 0;
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function TypographySampleRow({ spec }: { spec: TypographySpec }) {
  const sampleRef = useRef<HTMLDivElement>(null);
  const [bp, setBp] = useState<ActiveBreakpointInfo>(() =>
    typeof window !== "undefined"
      ? getActiveBreakpoint()
      : { key: "desktop", label: "Desktop", width: 1440 },
  );
  const [measured, setMeasured] = useState<MeasuredTypography | null>(null);

  const measure = useCallback(() => {
    const el = sampleRef.current;
    if (!el || typeof window === "undefined") return;

    const currentBp = getActiveBreakpoint();
    const expected = spec[currentBp.key];
    const style = window.getComputedStyle(el);

    const computedSize = parsePx(style.fontSize);
    const computedLine = parsePx(style.lineHeight);
    const computedWeight = Number.parseInt(style.fontWeight, 10);
    const computedLetter = parsePx(style.letterSpacing);

    const mismatches: string[] = [];
    if (computedSize === null || Math.abs(computedSize - expected.fontSize) > 0.5) {
      mismatches.push(`size ${style.fontSize} != ${expected.fontSize}px`);
    }
    if (computedLine === null || Math.abs(computedLine - expected.lineHeight) > 0.5) {
      mismatches.push(`line-height ${style.lineHeight} != ${expected.lineHeight}px`);
    }
    if (computedWeight !== expected.fontWeight) {
      mismatches.push(`weight ${style.fontWeight} != ${expected.fontWeight}`);
    }
    if (computedLetter === null || Math.abs(computedLetter - expected.letterSpacing) > 0.25) {
      mismatches.push(`letter-spacing ${style.letterSpacing} != ${expected.letterSpacing}px`);
    }

    let fontsStatus = "document.fonts unavailable";
    if (typeof document !== "undefined" && "fonts" in document) {
      const loadedFaces = Array.from(document.fonts).filter((f) => f.status === "loaded").length;
      fontsStatus = `${loadedFaces} font face(s) loaded (computed family alone does not prove glyph rendering)`;
    }

    const next: MeasuredTypography = {
      fontFamily: style.fontFamily,
      fontSize: style.fontSize,
      fontWeight: style.fontWeight,
      lineHeight: style.lineHeight,
      letterSpacing: style.letterSpacing,
      matches: mismatches.length === 0,
      mismatchDetails: mismatches,
      fontsStatus,
    };

    setBp((prev) => (prev.label === currentBp.label ? prev : currentBp));
    setMeasured((prev) => {
      if (
        prev &&
        prev.fontFamily === next.fontFamily &&
        prev.fontSize === next.fontSize &&
        prev.fontWeight === next.fontWeight &&
        prev.lineHeight === next.lineHeight &&
        prev.letterSpacing === next.letterSpacing &&
        prev.matches === next.matches &&
        prev.fontsStatus === next.fontsStatus
      ) {
        return prev;
      }
      return next;
    });
  }, [spec]);

  useEffect(() => {
    let rafId = 0;
    const scheduleMeasure = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(measure);
    };

    scheduleMeasure();

    window.addEventListener("resize", scheduleMeasure);

    const mediaQueries = queries.map(({ query }) => window.matchMedia(query));
    for (const mq of mediaQueries) {
      mq.addEventListener("change", scheduleMeasure);
    }

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleMeasure);
      resizeObserver.observe(document.documentElement);
    }

    let cancelled = false;
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) scheduleMeasure();
      });
      document.fonts.addEventListener("loadingdone", scheduleMeasure);
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", scheduleMeasure);
      for (const mq of mediaQueries) {
        mq.removeEventListener("change", scheduleMeasure);
      }
      resizeObserver?.disconnect();
      if (typeof document !== "undefined" && "fonts" in document) {
        document.fonts.removeEventListener("loadingdone", scheduleMeasure);
      }
    };
  }, [measure]);

  const expected = spec[bp.key];

  return (
    <div
      style={{
        padding: "var(--spacing-16)",
        backgroundColor: "var(--color-surface)",
        color: "var(--color-on-surface)",
        borderRadius: "var(--radius-medium)",
        border: "1px solid var(--color-outline-variant)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-8)",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--spacing-8)" }}>
        <strong style={{ fontSize: "var(--type-label-md-font-size)" }}>{spec.styleName}</strong>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-8)", alignItems: "center" }}>
          <code style={{ fontSize: "var(--type-caption-font-size)", color: "var(--color-on-surface-variant)" }}>
            {spec.tokenPrefix}-*
          </code>
          {measured && (
            <span
              style={{
                padding: "var(--spacing-4) var(--spacing-8)",
                borderRadius: "var(--radius-small)",
                fontSize: "var(--type-label-sm-font-size)",
                fontWeight: "var(--type-label-sm-font-weight)",
                backgroundColor: measured.matches ? "var(--color-success-container)" : "var(--color-error-container)",
                color: measured.matches ? "var(--color-on-success-container)" : "var(--color-on-error-container)",
              }}
            >
              {measured.matches ? "Match" : `Mismatch (${measured.mismatchDetails.join(", ")})`}
            </span>
          )}
        </div>
      </div>

      <div
        ref={sampleRef}
        style={{
          fontFamily: `var(${spec.tokenPrefix}-font-family)`,
          fontSize: `var(${spec.tokenPrefix}-font-size)`,
          fontWeight: `var(${spec.tokenPrefix}-font-weight)`,
          lineHeight: `var(${spec.tokenPrefix}-line-height)`,
          letterSpacing: `var(${spec.tokenPrefix}-letter-spacing)`,
          overflowWrap: "anywhere",
        }}
      >
        {spec.example}
      </div>

      <div
        style={{
          fontSize: "var(--type-caption-font-size)",
          color: "var(--color-on-surface-variant)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-4)",
        }}
      >
        <div>
          Active breakpoint: <strong>{bp.label}</strong> · Expected: {expected.fontSize}px / {expected.lineHeight}px ·
          w{expected.fontWeight} · ls {expected.letterSpacing}px
        </div>
        <div>
          Specs — Desktop: {spec.desktop.fontSize}/{spec.desktop.lineHeight} w{spec.desktop.fontWeight} (ls{" "}
          {spec.desktop.letterSpacing}px) · Tablet: {spec.tablet.fontSize}/{spec.tablet.lineHeight} · Mobile:{" "}
          {spec.mobile.fontSize}/{spec.mobile.lineHeight}
        </div>
        {measured && (
          <>
            <div>
              Computed: {measured.fontSize} / {measured.lineHeight} · w{measured.fontWeight} · ls{" "}
              {measured.letterSpacing} · family: <code>{measured.fontFamily}</code>
            </div>
            <div>Font loading: {measured.fontsStatus}</div>
          </>
        )}
      </div>
    </div>
  );
}

function TypographyView() {
  const specs = getTypographySpecs();
  const groups: Array<TypographySpec["group"]> = ["Display", "Heading", "Body", "Label", "Caption"];

  return (
    <FoundationPage
      title="Typography"
      description="All 13 Plus Jakarta Sans typography roles across Desktop, Tablet and Mobile breakpoints. Computed measurements refresh automatically on viewport resize, breakpoint change, and font load (tolerance: +/-0.5px size/line-height, +/-0.25px letter-spacing)."
    >
      {groups.map((group) => (
        <FoundationSection key={group} title={group}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
            {specs
              .filter((s) => s.group === group)
              .map((spec) => (
                <TypographySampleRow key={spec.tokenPrefix} spec={spec} />
              ))}
          </div>
        </FoundationSection>
      ))}
    </FoundationPage>
  );
}

const meta: Meta<typeof TypographyView> = {
  title: "Foundations/Typography",
  component: TypographyView,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof TypographyView>;

export const Default: Story = {};
