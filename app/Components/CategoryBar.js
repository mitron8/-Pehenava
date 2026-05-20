"use client";

import { motion } from "framer-motion";

const categories = [
  "For You",
  "Banarasi",
  "Sarees",
  "Kurtis",
  "Salwar Suits",
  "Lehengas",
  "Anarkali",
  "Festive",
  "Wedding",
  "Silk Edit",
];

export default function CategoryBar() {
  return (
    <section className="relative bg-[#f6f1ea] border-y border-[#e7ddd2] overflow-hidden">
      {/* subtle grain */}
      <div
        className="
          absolute
          inset-0

          opacity-[0.03]
          pointer-events-none
        "
        style={{
          backgroundImage:
            "url('https://grainy-gradients.vercel.app/noise.svg')",
        }}
      />

      <div
        className="
          relative
          z-10

          max-w-7xl
          mx-auto

          px-4
          sm:px-6
          md:px-10

          py-4
          md:py-5
        "
      >
        {/* MOBILE */}
        <div
          className="
            flex
            flex-wrap

            justify-center

            gap-x-5
            gap-y-4

            md:hidden
          "
        >
          {categories.map((item, index) => (
            <motion.button
              key={index}
              initial={{
                opacity: 0,
                y: 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.03,
              }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* underline */}
              <div
                className="
                  absolute
                  -bottom-1
                  left-0

                  h-[1px]
                  w-0

                  bg-[#7a4e42]

                  transition-all
                  duration-500

                  group-hover:w-full
                "
              />

              <span
                className="
                  text-[#4f4035]

                  text-[10px]

                  uppercase

                  tracking-[0.18em]

                  whitespace-nowrap

                  transition-all
                  duration-500

                  group-hover:text-[#111]
                "
              >
                {item}
              </span>
            </motion.button>
          ))}
        </div>

        {/* DESKTOP */}
        <div
          className="
            hidden
            md:flex

            items-center
            justify-center

            gap-10
          "
        >
          {categories.map((item, index) => (
            <motion.button
              key={index}
              initial={{
                opacity: 0,
                y: 10,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.03,
              }}
              viewport={{ once: true }}
              className="
                group
                relative
              "
            >
              {/* underline */}
              <div
                className="
                  absolute
                  -bottom-1.5
                  left-0

                  h-[1px]
                  w-0

                  bg-[#7a4e42]

                  transition-all
                  duration-500

                  group-hover:w-full
                "
              />

              <span
                className="
                  text-[#4f4035]

                  text-xs

                  uppercase

                  tracking-[0.28em]

                  whitespace-nowrap

                  transition-all
                  duration-500

                  group-hover:text-[#111]
                "
              >
                {item}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}