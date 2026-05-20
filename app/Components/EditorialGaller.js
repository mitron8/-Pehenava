"use client";

import { motion } from "framer-motion";

const galleryImages = [
  {
    image:
      "https://images.unsplash.com/photo-1654764746590-841871176bc0?q=80&w=764&auto=format&fit=crop",
    title: "Bridal",
  },

  {
    image:
      "https://images.unsplash.com/photo-1721324807065-d8899f1bf051?q=80&w=730&auto=format&fit=crop",
    title: "Wedding",
  },

  {
    image:
      "https://images.unsplash.com/photo-1747847472156-82c4cf8338c8?q=80&w=687&auto=format&fit=crop",
    title: "Elegance",
  },

  {
    image:
      "https://plus.unsplash.com/premium_photo-1724762182229-d964668aa5ec?q=80&w=1170&auto=format&fit=crop",
    title: "Festive",
  },

  {
    image:
      "https://plus.unsplash.com/premium_photo-1682096128630-c5ec99af10f3?q=80&w=678&auto=format&fit=crop",
    title: "Couture",
  },
];

export default function EditorialGallery() {
  return (
    <section className="relative bg-[#070707] overflow-hidden py-24 md:py-32">
      {/* grain */}
      <div
        className="
          absolute
          inset-0

          opacity-[0.03]
          mix-blend-screen
          pointer-events-none
        "
        style={{
          backgroundImage:
            "url('https://grainy-gradients.vercel.app/noise.svg')",
        }}
      />

      {/* ambient glow */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-red-900/10 blur-[140px]" />

      <div className="relative z-10">
        {/* heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.2,
          }}
          viewport={{ once: true }}
          className="
            px-5
            md:px-10

            mb-14
            md:mb-20
          "
        >
          <p
            className="
              uppercase

              tracking-[0.35em]

              text-[10px]

              text-white/35

              mb-5
            "
          >
            Editorial Gallery
          </p>

          <h2
            className="
              font-cinzel

              uppercase

              text-white

              text-3xl
              md:text-5xl

              leading-[0.92]

              tracking-[0.04em]
            "
          >
            Moments Of
            <br />
            Timeless Elegance
          </h2>

          <p
            className="
              text-white/55

              text-sm
              md:text-base

              leading-[1.8]

              mt-6

              max-w-xl
            "
          >
            Inspired by bridal traditions, festive evenings,
            and graceful silhouettes designed to be remembered.
          </p>
        </motion.div>

        {/* cinematic slider */}
        <div className="relative overflow-hidden">
          <motion.div
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
              flex

              gap-3
              md:gap-5

              w-max

              px-5
              md:px-10
            "
          >
            {[...galleryImages, ...galleryImages].map(
              (item, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    y: -5,
                  }}
                  className="
                    group

                    relative

                    min-w-[220px]
                    sm:min-w-[260px]
                    md:min-w-[320px]

                    overflow-hidden
                  "
                >
                  {/* image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="
                        w-full

                        h-[320px]
                        sm:h-[380px]
                        md:h-[500px]

                        object-cover

                        brightness-[0.88]

                        transition-all
                        duration-[1800ms]

                        group-hover:scale-[1.04]
                        group-hover:brightness-[1]
                      "
                    />

                    {/* overlays */}
                    <div className="absolute inset-0 bg-black/10" />

                    <div
                      className="
                        absolute
                        inset-0

                        opacity-0
                        group-hover:opacity-100

                        transition-all
                        duration-1000

                        bg-gradient-to-t
                        from-black/50
                        via-transparent
                        to-transparent
                      "
                    />
                  </div>

                  {/* text */}
                  <div
                    className="
                      absolute

                      bottom-5
                      left-5

                      md:bottom-7
                      md:left-7

                      z-10
                    "
                  >
                    <h3
                      className="
                        font-ballet

                        text-white

                        text-3xl
                        md:text-5xl

                        leading-none
                      "
                    >
                      {item.title}
                    </h3>
                  </div>
                </motion.div>
              )
            )}
          </motion.div>

          {/* fade edges */}
          <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-[#070707] to-transparent z-20 pointer-events-none" />

          <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-[#070707] to-transparent z-20 pointer-events-none" />
        </div>

        {/* button */}
        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          transition={{
            duration: 1.5,
            delay: 0.4,
          }}
          viewport={{ once: true }}
          className="
            mt-16
            md:mt-20

            flex
            justify-center
          "
        >
          <button
            className="
              border
              border-white/10

              bg-white/[0.03]
              backdrop-blur-xl

              px-7
              md:px-8

              py-4

              text-[10px]

              uppercase

              tracking-[0.35em]

              text-white/70

              transition-all
              duration-700

              hover:bg-white/[0.08]
              hover:text-white
            "
          >
            Follow On Instagram
          </button>
        </motion.div>
      </div>
    </section>
  );
}