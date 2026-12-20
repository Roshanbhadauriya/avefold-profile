"use client";
import { useState, useEffect } from "react";
import { MotionConfig, motion } from "motion/react";
import { duration, positions, point, referenceRate } from "@/lib/animation";
import { Button } from "@/components/ui/button";

function Track({
  progress,
  label,
  color,
}: {
  progress: number;
  label: string;
  color: string;
}) {
  const { x, y } = point(progress);
  return (
    <div className="mt-4">
      <div className="flex justify-between text-sm font-medium">
        <span>{label}</span>
        <span style={{ color }}>{Math.round(progress * 100)}%</span>
      </div>
      <svg
        viewBox="0 0 360 82"
        aria-hidden
        className="w-full"
        style={{ color }}
      >
        <path d="M12 76H348" stroke="var(--divider)" strokeWidth="2" />
        <path
          d="M12 66 q56 -100 112 0 q56 -100 112 0 q56 -100 112 0"
          fill="none"
          stroke="currentColor"
          strokeDasharray="3 5"
          opacity=".6"
          strokeWidth="1.5"
        />
        <ellipse
          cx={x}
          cy="76"
          rx={5 + y / 12}
          ry="2"
          fill="currentColor"
          opacity=".22"
        />
        <circle cx={x} cy={y} r="9" fill="currentColor" />
        <circle cx={x - 3} cy={y - 3} r="2.5" fill="white" opacity=".6" />
      </svg>
    </div>
  );
}

export function AnimationDemo() {
  const [fps, setFps] = useState(20);
  const [seconds, setSeconds] = useState(duration);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (!run && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let id: number;
    let start: number | undefined;

    function tick(now: number) {
      start ??= now;
      const elapsed = Math.min(duration, (now - start) / 1000);
      setSeconds(elapsed);
      if (elapsed < duration) id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [fps, run]);
  const { selected, reference } = positions(seconds, fps);
  return (
    <section className="demo" aria-labelledby="demo-title">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--highlight)]">
        Animation simulation
      </div>
      <h2
        id="demo-title"
        className="mt-4 text-2xl font-semibold tracking-tight"
      >
        Same path. Different frame rates.
      </h2>
      <p className="mt-2 text-sm">
        Both balls finish in three seconds. Lower the frame rate to see the
        jumps between positions.
      </p>
      <label
        htmlFor="fps"
        className="mt-5 flex justify-between text-sm font-semibold"
      >
        Simulated frame rate{" "}
        <span className="text-[var(--highlight)]">{fps} FPS</span>
      </label>
      <input
        id="fps"
        aria-keyshortcuts="Shift+F"
        aria-describedby="fps-help"
        className="block h-11 w-full cursor-pointer accent-[var(--highlight)]"
        type="range"
        min="10"
        max={referenceRate}
        step="5"
        value={fps}
        aria-valuetext={fps + " frames per second"}
        onChange={(e) => {
          setFps(e.target.valueAsNumber);
          setRun(0);
          setSeconds(
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? duration
              : 0,
          );
        }}
      />
      <Track
        label={`Selected · ${fps} FPS`}
        progress={selected}
        color="var(--fixed)"
      />
      <Track
        label="Reference · 60 FPS"
        progress={reference}
        color="var(--highlight)"
      />
      <p className="result" role="status">
        {fps === referenceRate
          ? "Both balls finish together with 180 updates each."
          : `${fps * duration} vs. ${referenceRate * duration} updates in 3 seconds. The top ball skips ${(referenceRate - fps) * duration} updates compared with 60 FPS.`}
      </p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <MotionConfig reducedMotion="user">
          <motion.div whileTap={{ scale: 0.96 }}>
            <Button
              id="replay"
              aria-keyshortcuts="Shift+R"
              className="h-11 cursor-pointer"
              onClick={() => {
                setSeconds(0);
                setRun((v) => v + 1);
              }}
            >
              Replay
            </Button>
          </motion.div>
        </MotionConfig>
        <span className="text-sm tabular-nums">
          {seconds.toFixed(1)} / 3.0 s
        </span>
      </div>
      <span id="fps-help" className="sr-only">
        Use the left and right arrow keys to change the frame rate.
      </span>
      <details className="mt-2 text-sm">
        <summary className="list-none underline underline-offset-4 [&::-webkit-details-marker]:hidden cursor-pointer py-3 font-medium">
          How the model works
        </summary>
        <p>
          Both balls follow three identical arcs. They share one clock. Each
          ball holds its position until its next simulated frame, then jumps to
          the position for that time. At 20 FPS that happens every 50 ms. These
          are simulated rates, not measurements of your screen.
        </p>
      </details>
    </section>
  );
}
