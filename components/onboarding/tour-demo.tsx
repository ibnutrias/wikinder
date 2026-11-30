"use client";

import { motion } from "framer-motion";
import { Bookmark, CornerUpLeft, MousePointer2, X } from "lucide-react";

/** Length of one demo beat. The tour timer is slightly longer, so each demo rests. */
const PLAY = 3.1;
const EASE = [0.22, 1, 0.36, 1] as const;

type StageProps = {
  step: number;
  animated: boolean;
};

export function TourDemo({
  device,
  step,
  animated,
}: {
  device: "touch" | "desktop";
  step: number;
  animated: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative h-60 overflow-hidden rounded-[var(--radius-box)] border border-hairline bg-base-100"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(var(--color-base-300) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="absolute inset-0">
        {device === "touch" ? (
          <TouchStage step={step} animated={animated} />
        ) : (
          <DesktopStage step={step} animated={animated} />
        )}
      </div>
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="h-28 w-48 overflow-hidden rounded-[var(--radius-field)] border border-hairline bg-base-100 shadow-float">
      <div className="h-10 w-full bg-base-300" />
      <div className="space-y-1.5 p-3">
        <span className="block h-2 w-3/4 rounded-full bg-base-300" />
        <span className="block h-1.5 w-full rounded-full bg-base-300" />
        <span className="block h-1.5 w-5/6 rounded-full bg-base-300" />
      </div>
    </div>
  );
}

function ReaderMock() {
  return (
    <div className="flex h-full w-full flex-col gap-2 rounded-[var(--radius-field)] border border-hairline bg-base-100 p-3 shadow-float">
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-full bg-base-200 text-muted">
          <CornerUpLeft aria-hidden="true" size={12} strokeWidth={2} />
        </span>
        <span className="h-1.5 w-14 rounded-full bg-base-300" />
      </div>
      <span className="mt-1 block h-2.5 w-4/5 rounded-full bg-base-content/80" />
      <span className="block h-1.5 w-full rounded-full bg-base-300" />
      <span className="block h-1.5 w-11/12 rounded-full bg-base-300" />
      <span className="block h-1.5 w-3/4 rounded-full bg-base-300" />
      <span className="mt-1 block h-1.5 w-2/3 rounded-full bg-base-300" />
    </div>
  );
}

function StageCenter({ top = "46%", children }: { top?: string; children: React.ReactNode }) {
  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ top }}
    >
      <div className="relative">{children}</div>
    </div>
  );
}

function BackCard() {
  return (
    <div className="absolute inset-0 translate-y-2.5 scale-95 rounded-[var(--radius-field)] border border-hairline bg-base-300/70" />
  );
}

function Stamp({
  tone,
  icon,
  animated,
  times,
}: {
  tone: "primary" | "muted";
  icon: React.ReactNode;
  animated: boolean;
  times: number[];
}) {
  return (
    <motion.span
      initial={animated ? { opacity: 0, scale: 0.9 } : false}
      animate={
        animated
          ? { opacity: [0, 0, 1, 1], scale: [0.9, 0.9, 1, 1] }
          : { opacity: 1, scale: 1 }
      }
      transition={
        animated ? { duration: PLAY, times, ease: EASE } : { duration: 0 }
      }
      className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-full px-2 py-1 t-12 font-semibold shadow-float ${
        tone === "primary" ? "bg-primary text-primary-content" : "bg-base-100 text-muted"
      }`}
    >
      {icon}
    </motion.span>
  );
}

/* -------------------------------------------------------------------------- */
/* Touch                                                                      */
/* -------------------------------------------------------------------------- */

function TouchStage({ step, animated }: StageProps) {
  const direction = step === 1 ? -1 : 1;
  const transition = animated
    ? { duration: PLAY, times: [0, 0.24, 0.52, 1], ease: "easeInOut" as const }
    : { duration: 0 };

  return (
    <>
      <StageCenter top="46%">
        <BackCard />

        {step === 2 ? (
          <motion.div
            key="reader"
            initial={animated ? { opacity: 0, scale: 0.9 } : false}
            animate={
              animated
                ? { opacity: [0, 0, 1, 1], scale: [0.9, 0.9, 1, 1] }
                : { opacity: 1, scale: 1 }
            }
            transition={
              animated
                ? { duration: PLAY, times: [0, 0.36, 0.6, 1], ease: EASE }
                : { duration: 0 }
            }
            className="absolute -inset-6"
          >
            <ReaderMock />
          </motion.div>
        ) : null}

        <motion.div
          key={`card-${step}`}
          initial={animated ? { x: 0, rotate: 0, scale: 1, opacity: 1 } : false}
          animate={
            animated
              ? step === 2
                ? { x: 0, rotate: 0, scale: [1, 1, 1.06, 1.06], opacity: [1, 1, 0, 0] }
                : {
                    x: [0, 0, 18 * direction, 108 * direction],
                    rotate: [0, 0, 2 * direction, 12 * direction],
                    scale: 1,
                    opacity: [1, 1, 1, 0],
                  }
              : { x: 0, rotate: 0, scale: 1, opacity: 1 }
          }
          transition={transition}
          className="relative"
        >
          <CardSkeleton />
          {step === 0 ? (
            <Stamp
              tone="primary"
              animated={animated}
              times={[0, 0.2, 0.36, 1]}
              icon={<Bookmark aria-hidden="true" size={11} strokeWidth={2} />}
            />
          ) : null}
          {step === 1 ? (
            <Stamp
              tone="muted"
              animated={animated}
              times={[0, 0.2, 0.36, 1]}
              icon={<X aria-hidden="true" size={11} strokeWidth={2} />}
            />
          ) : null}
        </motion.div>
      </StageCenter>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.span
          key={`finger-${step}`}
          initial={animated ? { opacity: 0, scale: 0.85 } : false}
          animate={
            animated
              ? step === 2
                ? { opacity: [0, 1, 1, 0], scale: [0.85, 1.2, 0.85, 0.6], x: 0 }
                : {
                    opacity: [0, 1, 1, 0],
                    scale: 1,
                    x: [0, 0, 20 * direction, 94 * direction],
                  }
              : { opacity: 0, scale: 0.85, x: 0 }
          }
          transition={transition}
          className="block size-9 rounded-full border-2 border-primary bg-primary/20"
        />
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Desktop                                                                    */
/* -------------------------------------------------------------------------- */

function Keycaps({
  keys,
  animated,
}: {
  keys: string[];
  animated: boolean;
}) {
  return (
    <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
      {keys.map((label, index) => (
        <motion.kbd
          key={label}
          animate={animated ? { y: [0, -5, 0], scale: [1, 0.96, 1] } : { y: 0 }}
          transition={
            animated
              ? {
                  duration: 0.55,
                  times: [0, 0.5, 1],
                  ease: "easeInOut",
                  repeat: 3,
                  repeatDelay: 0.3,
                  delay: index * 0.5,
                }
              : { duration: 0 }
          }
          className="flex h-9 min-w-9 items-center justify-center rounded-[var(--radius-selector)] border border-hairline bg-base-200 px-2.5 t-12 font-semibold text-base-content shadow-float"
        >
          {label}
        </motion.kbd>
      ))}
    </div>
  );
}

function DesktopStage({ step, animated }: StageProps) {
  const fade = animated
    ? { duration: PLAY, times: [0, 0.42, 0.7, 1], ease: EASE }
    : { duration: 0 };

  if (step === 0) {
    return (
      <>
        <StageCenter top="42%">
          <BackCard />

          <motion.div
            key="reader"
            initial={animated ? { opacity: 0, scale: 0.9 } : false}
            animate={
              animated
                ? { opacity: [0, 0, 1, 1], scale: [0.9, 0.9, 1, 1] }
                : { opacity: 1, scale: 1 }
            }
            transition={fade}
            className="absolute -inset-6"
          >
            <ReaderMock />
          </motion.div>

          <motion.div
            key="card"
            initial={animated ? { scale: 1, opacity: 1 } : false}
            animate={
              animated
                ? { scale: [1, 0.985, 1.05, 1.05], opacity: [1, 1, 0, 0] }
                : { scale: 1, opacity: 1 }
            }
            transition={animated ? { duration: PLAY, times: [0, 0.28, 0.6, 1], ease: EASE } : { duration: 0 }}
            className="relative"
          >
            <CardSkeleton />
          </motion.div>
        </StageCenter>

        <motion.span
          initial={animated ? { opacity: 1, x: 0, y: 0 } : false}
          animate={
            animated
              ? { opacity: [1, 1, 0, 0], x: [0, -34, -34, -34], y: [0, -22, -22, -22] }
              : { opacity: 1, x: -34, y: -22 }
          }
          transition={animated ? { duration: PLAY, times: [0, 0.3, 0.44, 1], ease: "easeInOut" } : { duration: 0 }}
          className="absolute bottom-16 right-14 text-base-content"
        >
          <MousePointer2 aria-hidden="true" size={20} strokeWidth={1.5} fill="currentColor" />
        </motion.span>

        <Keycaps keys={["Enter"]} animated={animated} />
      </>
    );
  }

  if (step === 1) {
    return (
      <>
        <StageCenter top="42%">
          <BackCard />
          <motion.div
            key="card"
            initial={animated ? { x: 0, rotate: 0 } : false}
            animate={
              animated
                ? { x: [0, 16, 0, -16, 0], rotate: 0 }
                : { x: 0, rotate: 0 }
            }
            transition={animated ? { duration: PLAY, times: [0, 0.2, 0.45, 0.7, 1], ease: "easeInOut" } : { duration: 0 }}
            className="relative"
          >
            <CardSkeleton />
            <motion.span
              initial={animated ? { opacity: 0 } : false}
              animate={animated ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }}
              transition={animated ? { duration: PLAY, times: [0, 0.2, 0.5, 1], ease: "easeInOut" } : { duration: 0 }}
              className="absolute right-2 top-2 rounded-full bg-primary px-2 py-1 t-12 font-semibold text-primary-content shadow-float"
            >
              →
            </motion.span>
          </motion.div>
        </StageCenter>

        <Keycaps keys={["←", "→", "↑"]} animated={animated} />
      </>
    );
  }

  return (
    <>
      <StageCenter top="42%">
        <BackCard />
        <motion.div
          key="card"
          initial={animated ? { x: -40, rotate: -8, opacity: 0.45 } : false}
          animate={
            animated
              ? { x: [-40, -40, 0, 0], rotate: [-8, -8, 0, 0], opacity: [0.45, 0.45, 1, 1] }
              : { x: 0, rotate: 0, opacity: 1 }
          }
          transition={animated ? { duration: PLAY, times: [0, 0.3, 0.6, 1], ease: EASE } : { duration: 0 }}
          className="relative"
        >
          <CardSkeleton />
        </motion.div>
      </StageCenter>

      <motion.div
        initial={animated ? { opacity: 0, y: 10 } : false}
        animate={
          animated
            ? { opacity: [0, 0, 1, 1], y: [10, 10, 0, 0] }
            : { opacity: 1, y: 0 }
        }
        transition={animated ? { duration: PLAY, times: [0, 0.34, 0.58, 1], ease: EASE } : { duration: 0 }}
        className="absolute inset-x-10 bottom-3 flex items-center gap-2 rounded-[var(--radius-field)] border border-hairline bg-base-200 px-3 py-2 shadow-float"
      >
        <CornerUpLeft aria-hidden="true" size={14} strokeWidth={2} className="text-primary" />
        <span className="h-1.5 w-20 rounded-full bg-base-300" />
      </motion.div>

      <Keycaps keys={["Z"]} animated={animated} />
    </>
  );
}
