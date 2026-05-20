"use client";

import { motion } from "framer-motion";

const weddingEvents = [
  {
    title: "Haldi",
    image:
      "https://images.unsplash.com/photo-1771992230505-97e0c3d38213?q=80&w=1170&auto=format&fit=crop",
  },

  {
    title: "Mehendi",
    image:
      "https://images.unsplash.com/photo-1770838446951-23c2e61c3d1c?q=80&w=687&auto=format&fit=crop",
  },

  {
    title: "Sangeet",
    image:
      "https://plus.unsplash.com/premium_photo-1724762183234-fb035b2ec53a?q=80&w=1311&auto=format&fit=crop",
  },

  {
    title: "Reception",
    image:
      "https://images.unsplash.com/photo-1674729446122-fb8e45c2948d?q=80&w=687&auto=format&fit=crop",
  },
];

export default function WeddingSection() {
  return (
    <section className="relative bg-[#f6f1ea] py-16 md:py-24 overflow-hidden">
      {/* soft ambient glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#d8b7a3]/20 blur-[160px]" />

      {/* grain */}
      <div
        className="
          absolute
          inset-0

          opacity-[0.03]
          mix-blend-multiply
          pointer-events-none
        "
        style={{
          backgroundImage:
            "url('https://grainy-gradients.vercel.app/noise.svg')",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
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
            duration: 1,
          }}
          viewport={{ once: true }}
          className="
            flex
            flex-col
            md:flex-row

            md:items-end
            md:justify-between

            gap-6

            mb-10
            md:mb-14
          "
        >
          <div>
            <p
              className="
                uppercase

                tracking-[0.3em]

                text-[10px]

                text-[#8b6f5a]

                mb-4
              "
            >
              Wedding Edit
            </p>

            <h2
              className="
                font-cinzel

                text-[#111]

                uppercase

                text-3xl
                md:text-5xl

                tracking-[0.04em]

                leading-[0.95]
              "
            >
              Made For
              <br />
              Indian Weddings
            </h2>
          </div>

          <p
            className="
              text-[#7a6858]

              text-sm

              leading-[1.8]

              max-w-md
            "
          >
            Curated collections crafted for every celebration —
            from intimate haldi mornings to grand receptions.
          </p>
        </motion.div>

        {/* cards */}
        <div
          className="
            grid

            grid-cols-2
            md:grid-cols-4

            gap-4
            md:gap-6
          "
        >
          {weddingEvents.map((item, index) => (
            <motion.a
              key={index}
              href="#"
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              className="group block"
            >
              {/* image */}
              <div
                className="
                  relative

                  overflow-hidden

                  bg-[#e8dfd5]

                  rounded-t-[120px]
                  rounded-b-[18px]

                  md:rounded-t-[180px]
                  md:rounded-b-[24px]
                "
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full

                    h-[260px]
                    sm:h-[340px]
                    md:h-[460px]

                    object-cover

                    transition-all
                    duration-[1600ms]

                    group-hover:scale-[1.05]
                  "
                />

                {/* subtle overlay */}
                <div className="absolute inset-0 bg-black/[0.08]" />

                {/* luxury hover gradient */}
                <div
                  className="
                    absolute
                    inset-0

                    opacity-0
                    group-hover:opacity-100

                    transition-all
                    duration-1000

                    bg-gradient-to-t
                    from-[#7a4e42]/20
                    via-transparent
                    to-transparent
                  "
                />
              </div>

              {/* content */}
              <div className="pt-5 text-center">
                <h3
                  className="
                    text-[#111]

                    text-lg
                    md:text-xl

                    tracking-[0.02em]
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    text-[#8b6f5a]

                    text-[10px]

                    uppercase

                    tracking-[0.22em]

                    mt-2
                  "
                >
                  Wedding Collection
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}