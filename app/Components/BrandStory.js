"use client";

import React from "react";
import { motion } from "framer-motion";

export default function TimelessElegance() {
  return (
    <section className="relative overflow-hidden bg-black py-32 md:py-44">
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 bg-red-900/10 blur-[180px]" />

      {/* GRAIN */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-screen"
        style={{
          backgroundImage:
            "url('https://grainy-gradients.vercel.app/noise.svg')",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div
          className="
            grid
            items-center
            gap-16

            md:grid-cols-2
          "
        >
          {/* LEFT IMAGE */}

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden "
          >
            <img
              src="https://images.unsplash.com/photo-1756483509254-3cc48a5a15b2?q=80&w=1200&auto=format&fit=crop"
              alt="Luxury Fashion"
              className="
                h-[600px]
                w-full
                object-cover
              "
            />

            <div className="absolute inset-0 bg-black/20" />
          </motion.div>

          {/* RIGHT CONTENT */}

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <p
              className="
                mb-6

                text-[11px]
                uppercase

                tracking-[0.4em]

                text-white/35
              "
            >
              Timeless Elegance
            </p>

            <h2
              className="
                font-cinzel

                text-5xl
                md:text-7xl

                uppercase

                leading-[0.95]

                text-white
              "
            >
              Crafted For
              <br />
              Graceful Women.
            </h2>

            <div className="my-10 h-[1px] w-24 bg-white/20" />

            <p
              className="
                text-sm
                md:text-base

                leading-[2]

                text-white/60
              "
            >
              Every piece is thoughtfully designed
              to blend Indian heritage with modern
              luxury. From handcrafted silhouettes
              to timeless fabrics, our collections
              celebrate elegance, confidence, and
              femininity in every detail.
            </p>

            <p
              className="
                mt-10

                font-ballet

                text-4xl
                md:text-5xl

                text-[#f0d2cb]
              "
            >
              Beyond Fashion
            </p>

           
          </motion.div>
        </div>
      </div>
    </section>
  );
}