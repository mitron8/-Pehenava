"use client";

import { motion } from "framer-motion";

export default function SaleBanner() {
  return (
    <section className="relative bg-[#f6f1ea] overflow-hidden py-8 md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: true }}
        className="
          relative

          min-h-[560px]
          md:h-[520px]

          overflow-hidden

          rounded-none
          md:rounded-[42px]

          flex
          items-end
          md:items-center

          justify-center
          md:justify-end

          px-6
          sm:px-8
          md:px-0

          py-16
          md:py-0

          mx-0
          md:mx-8
          lg:mx-10

          bg-[#e9dfd3]
        "
      >
        {/* background image */}
        <img
          src="https://images.unsplash.com/photo-1569810020669-aa9d38003ea7?q=80&w=1170&auto=format&fit=crop"
          alt="Sale Banner"
          className="
            absolute
            inset-0

            w-full
            h-full

            object-cover

            brightness-[0.78]

            scale-[1.02]
          "
        />

        {/* cinematic dark overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* readability gradient */}
        <div
          className="
            absolute
            inset-0

            bg-gradient-to-r
            from-black/10
            via-black/5
            to-black/45
          "
        />

        {/* bottom fade */}
        <div
          className="
            absolute
            inset-0

            bg-gradient-to-t
            from-black/40
            via-transparent
            to-transparent
          "
        />

        {/* grain */}
        <div
          className="
            absolute
            inset-0

            opacity-[0.03]
            mix-blend-screen
          "
          style={{
            backgroundImage:
              "url('https://grainy-gradients.vercel.app/noise.svg')",
          }}
        />

        {/* ambient glow */}
        <div className="absolute right-0 top-0 w-[420px] h-[420px] bg-[#d8b7a3]/20 blur-[160px]" />

        {/* content */}
        <div
          className="
            relative
            z-10

            w-full
            md:max-w-[560px]

            text-center
            md:text-right

            px-2
            sm:px-4
            md:px-16
          "
        >
          {/* small text */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.2,
            }}
            viewport={{ once: true }}
            className="
              uppercase

              tracking-[0.45em]

              text-[10px]
              sm:text-xs

              text-white/60

              mb-5
            "
          >
            Limited Time Offer
          </motion.p>

          {/* heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.6,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="
              font-cinzel

              uppercase

              text-white

              text-4xl
              sm:text-5xl
              md:text-7xl

              leading-[0.9]

              tracking-[0.04em]
            "
          >
            Up To
            <br />
            40% Off
          </motion.h2>

          {/* cursive */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{
              duration: 1.8,
              delay: 0.6,
            }}
            viewport={{ once: true }}
            className="
              font-ballet

              text-[#f0d2cb]

              text-4xl
              sm:text-5xl
              md:text-6xl

              mt-4
              mb-7

              leading-none
            "
          >
            Wedding Collection
          </motion.p>

          {/* description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{
              duration: 1.4,
              delay: 0.8,
            }}
            viewport={{ once: true }}
            className="
              text-white/75

              text-sm
              sm:text-base

              leading-relaxed

              max-w-md

              mx-auto
              md:ml-auto
            "
          >
            Discover handcrafted sarees, bridal silhouettes,
            and festive couture designed for unforgettable
            celebrations and timeless wedding moments.
          </motion.p>

          {/* button */}
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.2,
              delay: 0.3,
            }}
            viewport={{ once: true }}
            whileHover={{
              backgroundColor: "#ffffff",
              color: "#000000",
              scale: 1.03,
            }}
            className="
              mt-10

              border
              border-white/20

              bg-white/10
              backdrop-blur-md

              px-8
              py-4

              text-[10px]

              uppercase

              tracking-[0.35em]

              text-white

              transition-all
              duration-700
            "
          >
            Explore Sale
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}