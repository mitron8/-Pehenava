"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] overflow-hidden border-t border-white/5">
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
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-red-900/10 blur-[140px]" />

      <div
        className="
          relative
          z-10

          max-w-7xl
          mx-auto

          px-6
          md:px-10

          py-16
          md:py-20
        "
      >
        {/* TOP */}
        <div
          className="
            flex
            flex-col
            lg:flex-row

            justify-between

            gap-14
            lg:gap-20
          "
        >
          {/* BRAND */}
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
            className="max-w-md"
          >
            <p
              className="
                font-ballet

                text-white

                text-5xl
                md:text-6xl

                mb-5
              "
            >
              Pehenava
            </p>

            <p
              className="
                text-white/55

                text-sm
                md:text-base

                leading-[1.8]
              "
            >
              Handcrafted sarees, bridal couture, and timeless
              Indian silhouettes designed for graceful celebrations
              and unforgettable moments.
            </p>

            {/* minimal socials */}
            <div
              className="
                flex
                items-center
                gap-6

                mt-8
              "
            >
              {["Instagram", "Pinterest", "Facebook"].map(
                (item, index) => (
                  <a
                    key={index}
                    href="#"
                    className="
                      text-white/40

                      text-[11px]

                      uppercase

                      tracking-[0.25em]

                      transition-all
                      duration-500

                      hover:text-white
                    "
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </motion.div>

          {/* LINKS */}
          <div
            className="
              grid
              grid-cols-2
              sm:grid-cols-3

              gap-10
              md:gap-16
            "
          >
            {/* SHOP */}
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
                delay: 0.1,
              }}
              viewport={{ once: true }}
            >
              <p
                className="
                  uppercase

                  tracking-[0.3em]

                  text-[10px]

                  text-white/35

                  mb-6
                "
              >
                Shop
              </p>

              <div className="space-y-4">
                {[
                  "Sarees",
                  "Kurtis",
                  "Lehengas",
                  "Wedding",
                ].map((item, index) => (
                  <a
                    key={index}
                    href="#"
                    className="
                      block

                      text-white/60

                      text-sm

                      transition-all
                      duration-500

                      hover:text-white
                    "
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* COMPANY */}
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
                delay: 0.2,
              }}
              viewport={{ once: true }}
            >
              <p
                className="
                  uppercase

                  tracking-[0.3em]

                  text-[10px]

                  text-white/35

                  mb-6
                "
              >
                Company
              </p>

              <div className="space-y-4">
                {[
                  "About",
                  "Journal",
                  "Craftsmanship",
                  "Contact",
                ].map((item, index) => (
                  <a
                    key={index}
                    href="#"
                    className="
                      block

                      text-white/60

                      text-sm

                      transition-all
                      duration-500

                      hover:text-white
                    "
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* CONTACT */}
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
                delay: 0.3,
              }}
              viewport={{ once: true }}
              className="col-span-2 sm:col-span-1"
            >
              <p
                className="
                  uppercase

                  tracking-[0.3em]

                  text-[10px]

                  text-white/35

                  mb-6
                "
              >
                Contact
              </p>

              <div className="space-y-4">
                <p className="text-white/60 text-sm leading-[1.8]">
                  Kolkata, India
                </p>

                <a
                  href="mailto:hello@asteria.com"
                  className="
                    flex
                    items-center
                    gap-2

                    text-white/60
                    text-sm

                    transition-all
                    duration-500

                    hover:text-white
                  "
                >
                  hello@pehenava.com
                  <ArrowUpRight size={14} />
                </a>

                <a
                  href="tel:+910000000000"
                  className="
                    block

                    text-white/60
                    text-sm

                    transition-all
                    duration-500

                    hover:text-white
                  "
                >
                  +91 00000 00000
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM */}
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
            pt-6

            border-t
            border-white/5

            flex
            flex-col
            md:flex-row

            items-center
            justify-between

            gap-4
          "
        >
          <p
            className="
              text-white/30

              text-[11px]

              tracking-[0.12em]
            "
          >
            © 2026 Pehenava. ALL RIGHTS RESERVED.
          </p>

          <p
            className="
              text-white/25

              text-[10px]

              uppercase

              tracking-[0.3em]
            "
          >
            Crafted For Timeless Elegance
          </p>
        </motion.div>
      </div>
    </footer>
  );
}