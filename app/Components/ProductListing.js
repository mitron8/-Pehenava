"use client";

import { motion } from "framer-motion";
import CategoryBar from "./CategoryBar";

const products = [
  {
    title: "Banarasi Saree",
    price: "₹8,900",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },

  {
    title: "Silk Anarkali",
    price: "₹6,500",
    image:
      "https://m.media-amazon.com/images/I/51duqDtubSL._AC_UY1100_.jpg",
  },

  {
    title: "Wedding Lehenga",
    price: "₹14,999",
    image:
      "https://images.unsplash.com/photo-1767955694884-d4bf352c23c2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },

  {
    title: "Festive Kurti",
    price: "₹3,200",
    image:
      "https://images.unsplash.com/photo-1601571103477-e477a2a61d05?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },

  {
    title: "Red Bridal Saree",
    price: "₹12,500",
    image:
      "https://images.unsplash.com/photo-1717342586432-3fb4c5bd39c1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },

  {
    title: "Ivory Salwar Suit",
    price: "₹5,900",
    image:
      "https://plus.unsplash.com/premium_photo-1682096128630-c5ec99af10f3?q=80&w=678&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function ProductListing() {
  return (
    <section className="relative bg-[#f5f1eb] py-16 md:py-24">
      <CategoryBar/>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* heading */}
        <div className="flex items-end justify-between mb-10 md:mb-14">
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
              
            </p>

            <h2
              className="
                font-cinzel

                text-[#111]

                text-3xl
                md:text-5xl

                uppercase

                tracking-[0.05em]
              "
            >
              Curated Collection
            </h2>
          </div>

          <button
            className="
              hidden
              md:block

              text-[11px]

              uppercase

              tracking-[0.25em]

              text-[#111]

              border-b
              border-[#111]
            "
          >
            View All
          </button>
        </div>

        {/* products */}
        <div
          className="
            grid

            grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4

            gap-4
            md:gap-6
          "
        >
          {products.map((item, index) => (
            <motion.div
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
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              {/* image container */}
              <div
                className="
                  relative

                  overflow-hidden

                  bg-[#ebe4dc]
                "
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full

                    h-[220px]
                    sm:h-[280px]
                    md:h-[360px]

                    object-cover

                    transition-all
                    duration-[1200ms]

                    group-hover:scale-[1.04]
                  "
                />

                {/* hover overlay */}
                <div
                  className="
                    absolute
                    inset-0

                    bg-black/0
                    group-hover:bg-black/10

                    transition-all
                    duration-700
                  "
                />
              </div>

              {/* content */}
              <div className="pt-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3
                      className="
                        text-[#111]

                        text-sm
                        md:text-base

                        tracking-[0.02em]
                      "
                    >
                      {item.title}
                    </h3>

                    <p
                      className="
                        text-[#8b6f5a]

                        text-[11px]

                        uppercase

                        tracking-[0.18em]

                        mt-2
                      "
                    >
                     Curated Collection
                    </p>
                  </div>

                  <p
                    className="
                      text-[#111]

                      text-sm

                      whitespace-nowrap
                    "
                  >
                    {item.price}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}