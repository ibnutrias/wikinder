"use client";

import { motion } from "framer-motion";
import { ArticleCard } from "@/components/card/article-card";
import { SwipeCard, type SwipeCardHandle } from "@/components/deck/swipe-card";
import { SPRING_SOFT, useMotionEnabled } from "@/lib/motion";
import type { Card, Theme } from "@/lib/types";
import type { SwipeDirection } from "@/components/deck/swipe-card";
import type { RefObject } from "react";

type CardStackProps = {
  cards: Card[];
  theme: Theme;
  topRef: RefObject<SwipeCardHandle | null>;
  active?: boolean;
  onAction: (direction: SwipeDirection) => void;
  onOpen: () => void;
  onHide: () => void;
};

const REST = [
  { scale: 1, y: 0 },
  { scale: 0.96, y: 12 },
  { scale: 0.92, y: 24 },
];

export function CardStack({
  cards,
  theme,
  topRef,
  active = true,
  onAction,
  onOpen,
  onHide,
}: CardStackProps): React.ReactElement {
  const motionOn = useMotionEnabled();

  return (
    <div className="relative h-full w-full">
      {cards.map((card, index) => {
        const isTop = index === 0;
        const rest = REST[Math.min(index, REST.length - 1)];
        return (
          <motion.div
            key={card.pageId}
            initial={
              motionOn
                ? { opacity: 0, scale: rest.scale - 0.03, y: rest.y + 10 }
                : false
            }
            animate={{ scale: rest.scale, y: rest.y, opacity: 1 }}
            transition={motionOn ? SPRING_SOFT : { duration: 0 }}
            style={{ zIndex: 10 - index }}
            className="absolute inset-0"
            aria-hidden={isTop ? undefined : true}
          >
            {isTop ? (
              <SwipeCard
                ref={topRef}
                card={card}
                theme={theme}
                priority
                active={active}
                onAction={onAction}
                onOpen={onOpen}
                onHide={onHide}
              />
            ) : (
              <div className="h-full w-full">
                <ArticleCard card={card} theme={theme} showMenu={false} />
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
