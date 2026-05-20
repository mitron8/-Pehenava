"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Aanya",
    city: "Kolkata",
    review:
      "The saree felt timeless and modern at once. It became the most beautiful part of my wedding evening.",
  },

  {
    name: "Ritika",
    city: "Delhi",
    review:
      "Every detail felt handcrafted with elegance. The fabric and drape felt beautifully luxurious.",
  },

  {
    name: "Meher",
    city: "Mumbai",
    review:
      "I wanted something graceful and cinematic — this felt exactly like that moment.",
  },
];

export default function ClientMoments() {
  return (
    <section
      className="
        relative
        bg-[#080808]
        overflow-hidden

        min-h-screen

        flex
        items-center

        py-16
      "
    >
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
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-red-900/10 blur-[140px]" />

      <div
        className="
          relative
          z-10

          max-w-7xl
          mx-auto

          w-full

          px-5
          md:px-10

          grid
          grid-cols-1
          lg:grid-cols-2

          gap-10
          lg:gap-16

          items-center
        "
      >
        {/* LEFT IMAGE */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* image */}
          <div className="relative overflow-hidden">
            <img
              src="https://plus.unsplash.com/premium_photo-1720798652051-6fa4e380a010?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Bride"
              className="
                w-full

                h-[320px]
                sm:h-[420px]
                md:h-[540px]

                object-cover

                brightness-[0.88]

                transition-all
                duration-[1800ms]

                hover:scale-[1.03]
              "
            />

            {/* overlays */}
            <div className="absolute inset-0 bg-black/15" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>

          {/* floating quote */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1.2,
              delay: 0.4,
            }}
            viewport={{ once: true }}
            className="
              absolute

              bottom-4
              left-4

              md:bottom-8
              md:left-8

              bg-white/[0.04]
              backdrop-blur-xl

              border
              border-white/10

              p-4
              md:p-5

              max-w-[220px]
              md:max-w-[260px]
            "
          >
            <p
              className="
                font-ballet

                text-[#f0d2cb]

                text-3xl
                md:text-4xl

                mb-3
              "
            >
              Loved deeply
            </p>

            <p
              className="
                text-white/65

                text-xs
                md:text-sm

                leading-[1.7]
              "
            >
              Designed to become part of unforgettable wedding memories.
            </p>
          </motion.div>
        </motion.div>

        {/* RIGHT CONTENT */}
        <div>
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
            className="mb-10"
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
              Client Moments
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
              Loved In
              <br />
              Every Celebration
            </h2>

            <p
              className="
                text-white/55

                text-sm
                md:text-base

                leading-[1.7]

                mt-6

                max-w-lg
              "
            >
              From intimate ceremonies to grand receptions,
              our pieces become part of unforgettable moments
              shared across generations.
            </p>
          </motion.div>

          {/* reviews */}
          <div className="space-y-3">
            {reviews.map((item, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -3,
                }}
                className="
                  relative

                  bg-white/[0.03]
                  backdrop-blur-xl

                  border
                  border-white/10

                  p-4
                  md:p-5

                  transition-all
                  duration-700

                  hover:bg-white/[0.05]
                  hover:border-white/20
                "
              >
                {/* glow */}
                <div
                  className="
                    absolute
                    inset-0

                    opacity-0
                    hover:opacity-100

                    transition-all
                    duration-700

                    bg-gradient-to-r
                    from-red-500/[0.04]
                    to-orange-500/[0.04]
                  "
                />

                <div className="relative z-10">
                  <p
                    className="
                      text-white/70

                      text-xs
                      md:text-sm

                      leading-[1.7]
                    "
                  >
                    “{item.review}”
                  </p>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-8 h-[1px] bg-white/20" />

                    <p
                      className="
                        text-white/40

                        uppercase

                        tracking-[0.2em]

                        text-[9px]
                        md:text-[10px]
                      "
                    >
                      {item.name} — {item.city}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}