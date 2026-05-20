"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const slides = [
  {
    title: "Banarasi Sarees",
    subtitle: "Quiet luxury woven in tradition",
    image:
      "https://plus.unsplash.com/premium_photo-1724762184033-9cc2c795d867?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Silk Kurtis",
    subtitle: "Soft silhouettes for timeless evenings",
    image:
      "https://images.unsplash.com/photo-1773439877855-cd193d949717?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Festive Suits",
    subtitle: "Crafted slowly. Worn gracefully.",
    image:
      "https://plus.unsplash.com/premium_photo-1682090811844-e0a89fb2c780?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://images.unsplash.com/photo-1583391733981-849c1f6b6606?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function LuxuryCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* background images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 2.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover"
          />

          {/* dark overlay */}
          <div className="absolute inset-0 bg-black/55" />

          {/* blur */}
          <div className="absolute inset-0 backdrop-blur-[1px]" />

          {/* grain */}
          <div
            className="absolute inset-0 opacity-[0.06] mix-blend-screen"
            style={{
              backgroundImage:
                "url('https://grainy-gradients.vercel.app/noise.svg')",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* content */}
      <div className="relative z-20 flex h-full items-center justify-center px-6">
        <div className="text-center max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current + "text"}
              initial={{
                opacity: 0,
                y: 80,
                filter: "blur(10px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                y: -40,
                filter: "blur(10px)",
              }}
              transition={{
                duration: 1.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* small text */}
              <p className="mb-6 uppercase tracking-[0.5em] text-[10px] md:text-xs text-white/50">
                Curated Indian Wear
              </p>

              {/* main title */}
              <h2 className="text-5xl md:text-8xl font-light leading-[0.9] tracking-[-0.04em] text-white/95">
                {slides[current].title}
              </h2>

              {/* subtitle */}
              <p className="mt-8 text-sm md:text-base text-white/55 tracking-wide max-w-md mx-auto leading-relaxed">
                {slides[current].subtitle}
              </p>

              {/* button */}
              <motion.button
                whileHover={{
                  backgroundColor: "rgba(255,255,255,1)",
                  color: "#000",
                }}
                transition={{
                  duration: 0.8,
                }}
                className="mt-14 border border-white/20 bg-white/5 backdrop-blur-md px-8 py-4 text-[10px] uppercase tracking-[0.45em] text-white/80"
              >
                Explore Collection
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* progress */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`h-[2px] rounded-full transition-all duration-700 ${
              current === index
                ? "w-16 bg-white/80"
                : "w-6 bg-white/20"
            }`}
          />
        ))}
      </div>
    </section>
  );
}