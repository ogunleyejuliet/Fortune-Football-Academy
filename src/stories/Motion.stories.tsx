import { useEffect, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FoundationPage, FoundationSection } from "./FoundationLayout";
import { getMotionTokens } from "./foundationData";

const controlButtonStyle: React.CSSProperties = {
  minHeight: "var(--spacing-44)",
  padding: "var(--spacing-8) var(--spacing-16)",
  borderRadius: "var(--radius-medium)",
  border: "var(--border-width-1) solid var(--color-outline)",
  backgroundColor: "var(--color-surface)",
  color: "var(--color-on-surface)",
  fontFamily: "var(--type-label-md-font-family)",
  fontSize: "var(--type-label-md-font-size)",
  fontWeight: "var(--type-label-md-font-weight)",
  cursor: "pointer",
};

function DurationDemoRow({
  name,
  cssVar,
  value,
  easingVar,
  reducedMotion,
  active,
  onReplay,
  onReset,
}: {
  name: string;
  cssVar: string;
  value: string;
  easingVar: string;
  reducedMotion: boolean;
  active: boolean;
  onReplay: () => void;
  onReset: () => void;
}) {
  const effectiveDuration = reducedMotion ? "var(--motion-duration-instant)" : `var(${cssVar})`;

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
        gap: "var(--spacing-12)",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--spacing-8)" }}>
        <div>
          <strong style={{ fontSize: "var(--type-label-lg-font-size)" }}>{name}</strong>{" "}
          <code style={{ fontSize: "var(--type-caption-font-size)", color: "var(--color-on-surface-variant)" }}>
            {cssVar}
          </code>
        </div>
        <span style={{ fontSize: "var(--type-body-sm-font-size)", color: "var(--color-on-surface-variant)" }}>
          Resolved: {value}
        </span>
      </div>

      <div
        style={{
          padding: "var(--spacing-16)",
          borderRadius: "var(--radius-small)",
          backgroundColor: active ? "var(--color-primary-container)" : "var(--color-surface-container)",
          color: active ? "var(--color-on-primary-container)" : "var(--color-on-surface)",
          transitionProperty: "background-color",
          transitionDuration: effectiveDuration,
          transitionTimingFunction: `var(${easingVar})`,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--spacing-12)",
        }}
      >
        <div
          style={{
            padding: "var(--spacing-8) var(--spacing-16)",
            borderRadius: "var(--radius-small)",
            backgroundColor: "var(--color-primary)",
            color: "var(--color-on-primary)",
            opacity: active ? 1 : 0.38,
            transform: active && !reducedMotion ? "translateX(var(--spacing-32))" : "translateX(0)",
            transitionProperty: "transform, opacity",
            transitionDuration: effectiveDuration,
            transitionTimingFunction: `var(${easingVar})`,
            fontSize: "var(--type-label-md-font-size)",
          }}
        >
          State: {active ? "Active" : "Idle"}
        </div>

        <div style={{ display: "flex", gap: "var(--spacing-8)" }}>
          <button type="button" style={controlButtonStyle} onClick={onReplay} aria-label={`Replay ${name} motion`}>
            Replay
          </button>
          <button type="button" style={controlButtonStyle} onClick={onReset} aria-label={`Reset ${name} motion`}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

function MotionView() {
  const { durations, easings } = getMotionTokens();
  const easing = easings[0];
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeMap, setActiveMap] = useState<Record<string, boolean>>({});
  const [easingActive, setEasingActive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Each track owns its current frame, including the second frame of a replay.
  const frames = useRef(new Map<string, number>());
  useEffect(() => {
    const pending = frames.current;
    return () => {
      for (const id of pending.values()) window.cancelAnimationFrame(id);
      pending.clear();
    };
  }, []);

  const cancel = (track: string) => {
    const id = frames.current.get(track);
    if (id !== undefined) window.cancelAnimationFrame(id);
    frames.current.delete(track);
  };

  const schedule = (track: string, activate: () => void) => {
    const first = window.requestAnimationFrame(() => {
      const second = window.requestAnimationFrame(() => {
        frames.current.delete(track);
        activate();
      });
      frames.current.set(track, second);
    });
    frames.current.set(track, first);
  };

  const resetOne = (cssVar: string) => {
    cancel(cssVar);
    setActiveMap((prev) => ({ ...prev, [cssVar]: false }));
  };

  const replayOne = (cssVar: string) => {
    resetOne(cssVar);
    schedule(cssVar, () => setActiveMap((prev) => ({ ...prev, [cssVar]: true })));
  };

  const playAll = () => durations.forEach(({ cssVar }) => replayOne(cssVar));
  const resetAll = () => durations.forEach(({ cssVar }) => resetOne(cssVar));

  const resetEasing = () => {
    cancel("easing");
    setEasingActive(false);
  };

  const replayEasing = () => {
    resetEasing();
    schedule("easing", () => setEasingActive(true));
  };

  return (
    <FoundationPage
      title="Motion"
      description="Interactive demonstrations of all duration and easing tokens from design-tokens.json, respecting prefers-reduced-motion."
    >
      <FoundationSection title="Reduced Motion Status">
        <div
          style={{
            padding: "var(--spacing-16)",
            borderRadius: "var(--radius-medium)",
            backgroundColor: reducedMotion ? "var(--color-warning-container)" : "var(--color-surface-container)",
            color: reducedMotion ? "var(--color-on-warning-container)" : "var(--color-on-surface)",
            border: "1px solid var(--color-outline-variant)",
            fontSize: "var(--type-body-md-font-size)",
          }}
        >
          <strong>OS prefers-reduced-motion:</strong> {reducedMotion ? "Active (reduce)" : "Inactive (no-preference)"} —{" "}
          {reducedMotion
            ? "Movement is suppressed and transitions use --motion-duration-instant (0ms)."
            : "Transitions run at their token durations. Enable Reduce Motion in your OS to verify suppression."}
        </div>
      </FoundationSection>

      <FoundationSection title="Duration Comparison">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-8)" }}>
          <button type="button" style={controlButtonStyle} onClick={playAll}>
            Play all
          </button>
          <button type="button" style={controlButtonStyle} onClick={resetAll}>
            Reset all
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
          {durations.map((item) => (
            <DurationDemoRow
              key={item.cssVar}
              name={item.name}
              cssVar={item.cssVar}
              value={item.value}
              easingVar={easing.cssVar}
              reducedMotion={reducedMotion}
              active={Boolean(activeMap[item.cssVar])}
              onReplay={() => replayOne(item.cssVar)}
              onReset={() => resetOne(item.cssVar)}
            />
          ))}
        </div>
      </FoundationSection>

      <FoundationSection title="Easing Curve">
        <div
          style={{
            padding: "var(--spacing-16)",
            backgroundColor: "var(--color-surface)",
            color: "var(--color-on-surface)",
            borderRadius: "var(--radius-medium)",
            border: "1px solid var(--color-outline-variant)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--spacing-16)",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--spacing-8)" }}>
            <div>
              <strong>{easing.name}</strong> <code>{easing.cssVar}</code>
            </div>
            <span style={{ color: "var(--color-on-surface-variant)", fontSize: "var(--type-body-sm-font-size)" }}>
              {easing.value}
            </span>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--spacing-24)" }}>
            <svg
              width="120"
              height="120"
              viewBox="0 0 100 100"
              role="img"
              aria-label="Standard easing cubic-bezier(0.2, 0, 0, 1) curve"
              style={{
                border: "1px solid var(--color-outline-variant)",
                borderRadius: "var(--radius-small)",
                backgroundColor: "var(--color-surface-container-lowest)",
              }}
            >
              <line x1="0" y1="100" x2="100" y2="0" stroke="var(--color-outline-variant)" strokeWidth="1" />
              <path d="M 0 100 C 20 100, 0 0, 100 0" fill="none" stroke="var(--color-primary)" strokeWidth="3" />
            </svg>

            <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
              <div
                style={{
                  padding: "var(--spacing-12)",
                  backgroundColor: "var(--color-surface-container)",
                  borderRadius: "var(--radius-small)",
                }}
              >
                <div
                  style={{
                    width: "var(--spacing-44)",
                    height: "var(--spacing-24)",
                    borderRadius: "var(--radius-small)",
                    backgroundColor: "var(--color-primary)",
                    transform: easingActive && !reducedMotion ? "translateX(var(--spacing-80))" : "translateX(0)",
                    transitionProperty: "transform",
                    transitionDuration: reducedMotion
                      ? "var(--motion-duration-instant)"
                      : "var(--motion-duration-standard)",
                    transitionTimingFunction: `var(${easing.cssVar})`,
                  }}
                />
              </div>
              <div style={{ display: "flex", gap: "var(--spacing-8)" }}>
                <button type="button" style={controlButtonStyle} onClick={replayEasing}>
                  Replay easing
                </button>
                <button type="button" style={controlButtonStyle} onClick={resetEasing}>
                  Reset easing
                </button>
              </div>
            </div>
          </div>
        </div>
      </FoundationSection>
    </FoundationPage>
  );
}

const meta: Meta<typeof MotionView> = {
  title: "Foundations/Motion",
  component: MotionView,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof MotionView>;

export const Default: Story = {};
