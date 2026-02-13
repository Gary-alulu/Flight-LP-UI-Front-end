"use client";

import { motion } from "framer-motion";

import Image from "next/image";
import { useEffect, useState } from "react";

const airlines = [
  {
    name: "Qatar Airways",
    image: "/images/qatar airways.jpg",
  },
  {
    name: "Emirates",
    image: "/images/emirates.jpg",
  },
  {
    name: "Etihad Airways",
    image: "/images/etihad airways.jpg",
  },
];

export default function AirlinesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0); // Start with Qatar Airways (index 0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % airlines.length);
    }, 4000); // 4 seconds total (slide + pause)

    return () => clearInterval(interval);
  }, []);

  // Helper to determine position relative to active index
  // Returns: 'center', 'left', 'right'
  const getPosition = (index: number) => {
    if (index === activeIndex) return "center";
    const prevIndex = (activeIndex - 1 + airlines.length) % airlines.length;
    const nextIndex = (activeIndex + 1) % airlines.length;
    if (index === prevIndex) return "left";
    if (index === nextIndex) return "right";
    return "hidden";
  };

  const variants = {
    center: {
      x: "0%",
      scale: 1.1,
      opacity: 1,
      zIndex: 20,
      filter: "blur(0px)",
      transition: { duration: 0.8, type: "spring", bounce: 0.2 },
    },
    left: {
      x: "-100%", // Move further left to avoid overlap
      scale: 0.85,
      opacity: 0.6,
      zIndex: 10,
      filter: "blur(0px)",
      transition: { duration: 0.8, type: "spring", bounce: 0.2 },
    },
    right: {
      x: "100%", // Move further right
      scale: 0.85,
      opacity: 0.6,
      zIndex: 10,
      filter: "blur(0px)",
      transition: { duration: 0.8, type: "spring", bounce: 0.2 },
    },
  };

  return (
    <div className="relative mx-auto w-full max-w-6xl py-20">
      <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden md:h-[500px]">
        {airlines.map((item, index) => {
          const position = getPosition(index);
          const isCenter = position === "center";

          return (
            <motion.div
              key={item.name}
              variants={variants}
              initial="right" // Initial entry direction could be refined, but simpler is okay
              animate={position}
              className="absolute aspect-square w-[280px] rounded-[2.5rem] bg-zinc-100 shadow-xl md:w-[400px]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[2.5rem]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />

                {/* Overlay for side items */}
                {!isCenter && <div className="absolute inset-0 bg-black/10" />}

                {/* Center Item Gradient */}
                {isCenter && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                )}
              </div>

              {/* Airline Name - positioned at bottom center of the card */}
              <div className="absolute inset-x-0 bottom-8 flex justify-center sm:bottom-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                  className="rounded-2xl bg-white/90 px-6 py-3 shadow-lg backdrop-blur-sm"
                >
                  <span className="whitespace-nowrap text-lg font-bold text-black sm:text-2xl">
                    {item.name}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
