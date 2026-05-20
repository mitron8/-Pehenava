"use client";

import { motion } from "framer-motion";

const categories = [
  {
    title: "Sale",
    image:
      "https://images.unsplash.com/photo-1609017604163-e4ca9c619b9b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },

  {
    title: "Sarees",
    image:
      "https://images.unsplash.com/photo-1727430228383-aa1fb59db8bf?q=80&w=687&auto=format&fit=crop",
  },

  {
    title: "Salwar Suits",
    image:
      "https://images.unsplash.com/photo-1583391733981-8b530b760347?q=80&w=765&auto=format&fit=crop",
  },

  {
    title: "Dress Materials",
    image:
      "https://images.unsplash.com/photo-1588140686379-1b76a52103dc?q=80&w=735&auto=format&fit=crop",
  },

  {
    title: "Lehengas",
    image:
      "https://cdn.pixabay.com/photo/2023/01/19/16/43/woman-7729639_1280.jpg",
  },

  {
    title: "Kurti",
    image:
      "https://cdn.pixabay.com/photo/2022/12/04/07/03/woman-7633843_1280.jpg",
  },

  {
    title: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1710440189404-e95fabead2a3?q=80&w=687&auto=format&fit=crop",
  },
];

export default function CategorySection() {
  return (
    <section className="relative bg-[#f5f1eb] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* heading */}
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
              Categories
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
              Explore Collections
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
            Discover timeless Indian silhouettes crafted
            for weddings, celebrations, and everyday elegance.
          </p>
        </motion.div>

        {/* categories */}
        <div
          className="
            grid

            grid-cols-2
            md:grid-cols-4
            lg:grid-cols-7

            gap-4
            md:gap-5
          "
        >
          {categories.map((item, index) => (
            <motion.a
              href="#"
              key={index}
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
                delay: index * 0.04,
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
                "
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full

                    h-[180px]
                    sm:h-[220px]
                    md:h-[260px]

                    object-cover

                    transition-all
                    duration-[1400ms]

                    group-hover:scale-[1.05]
                  "
                />

                {/* subtle overlay */}
                <div className="absolute inset-0 bg-black/[0.08]" />
              </div>

              {/* content */}
              <div className="pt-4">
                <p
                  className="
                    text-[#111]

                    text-sm
                    md:text-[15px]

                    tracking-[0.02em]
                  "
                >
                  {item.title}
                </p>

                <p
                  className="
                    text-[#8b6f5a]

                    text-[10px]

                    uppercase

                    tracking-[0.18em]

                    mt-2
                  "
                >
                  Shop Now
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}