"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { HOME_CONTENT, KITS } from "@/data/publicContent";
import { cn } from "@/lib/cn";
import themeStyles from "@/app/(public)/public-theme.module.css";
import styles from "./KitShowcase.module.css";

export function KitShowcase() {
  const railRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; left: number } | null>(null);
  const blockedRef = useRef(false);

  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const getStep = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return 1;
    return rail.scrollWidth > rail.clientWidth ? (rail.scrollWidth - rail.clientWidth) / 5 : 1;
  }, []);

  const go = useCallback(
    (index: number, instant = false) => {
      const rail = railRef.current;
      if (!rail) return;
      const clamped = Math.min(5, Math.max(0, index));
      rail.scrollTo?.({
        left: clamped * getStep(),
        behavior: instant || reducedMotion ? "instant" : "smooth",
      });
      setActive(clamped);
      setPos(clamped);
    },
    [getStep, reducedMotion],
  );

  const handleScroll = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const nextPos = Math.max(0, Math.min(5, rail.scrollLeft / getStep()));
    setPos(nextPos);
    setActive(Math.round(nextPos));
  }, [getStep]);

  useEffect(() => {
    const onResize = () => go(active, true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active, go]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keyMap: Record<string, number> = {
      ArrowLeft: active - 1,
      ArrowRight: active + 1,
      Home: 0,
      End: 5,
    };
    const next = keyMap[e.key];
    if (next !== undefined) {
      e.preventDefault();
      go(next);
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    blockedRef.current = false;
    if (e.pointerType !== "mouse" || e.button !== 0 || !railRef.current) return;
    dragRef.current = { x: e.clientX, left: railRef.current.scrollLeft };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!dragRef.current || !rail) return;
    const dx = e.clientX - dragRef.current.x;
    if (Math.abs(dx) > 4) {
      blockedRef.current = true;
      setDragging(true);
      rail.setPointerCapture(e.pointerId);
    }
    if (blockedRef.current) {
      rail.scrollLeft = dragRef.current.left - dx;
    }
  };

  const finishDrag = () => {
    const rail = railRef.current;
    if (!dragRef.current || !rail) return;
    const delta = rail.scrollLeft - dragRef.current.left;
    const step = getStep();
    let idx = Math.round(rail.scrollLeft / step);
    if (Math.abs(delta) > 30 && Math.abs(delta) < step / 2) {
      idx = Math.round(dragRef.current.left / step) + Math.sign(delta);
    }
    dragRef.current = null;
    setDragging(false);
    if (blockedRef.current) go(idx);
  };

  return (
    <section id="kits" className={styles.kits} aria-label="Our kits" aria-roledescription="carousel">
      <div className={styles.row}>
        <h2 className={cn(themeStyles.ffaDisplayHeading, styles.heading)}>{HOME_CONTENT.kitsHeading}</h2>
        <div className={styles.buttons}>
          {KITS.map((kit, i) => (
            <button
              key={kit.id}
              type="button"
              className={styles.btn}
              aria-pressed={active === i}
              onClick={() => go(i)}
            >
              {kit.name}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={railRef}
        tabIndex={0}
        className={cn(styles.rail, dragging && styles.dragging)}
        aria-label="Kit lineup. Swipe or use the left and right keys"
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        {KITS.map((kit, i) => {
          const d = Math.min(1, Math.abs(i - pos));
          const scale = reducedMotion ? 1 : 1 - 0.13 * d;
          const opacity = 1 - 0.62 * d;

          return (
            <div
              key={kit.id}
              className={styles.look}
              style={{ opacity }}
              onClick={() => {
                if (!blockedRef.current) go(i);
              }}
            >
              <div
                className={styles.pair}
                role="img"
                aria-label={`${i === 4 ? "Two academy coaches" : "A boy and girl"} wearing the ${kit.name} kit`}
                style={{
                  width: `${(kit.width / 396) * 100}%`,
                  aspectRatio: `${kit.width} / 724`,
                  backgroundSize: `${(2172 / kit.width) * 100}% 100%`,
                  backgroundPosition: `${((kit.centre - kit.width / 2) / (2172 - kit.width)) * 100}% center`,
                  transform: `scale(${scale})`,
                }}
              />
              <b className={styles.kitName}>{kit.name}</b>
            </div>
          );
        })}
      </div>

      <p className={styles.caption} aria-live="polite">
        {KITS[active]?.description}
      </p>

      <div className={styles.track} aria-hidden="true">
        <i className={styles.thumb} style={{ transform: `translateX(${pos * 100}%)` }} />
      </div>
    </section>
  );
}
