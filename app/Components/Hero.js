"use client";

import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/35 z-[1]" />

      {/* GRAIN */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          mix-blend-screen
          pointer-events-none
          z-[2]
        "
        style={{
          backgroundImage:
            "url('https://grainy-gradients.vercel.app/noise.svg')",
        }}
      />

      {/* CONTENT */}
      <div
        className="
          relative
          z-[5]
          flex
          h-full
          w-full
          flex-col
          items-center
          justify-end
          px-6
          pb-16
          md:pb-90
          mt:40
        "
      >

        {/* ANIMATED TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.8,
            delay: 0.3,
            ease: "easeOut",
          }}
          className="text-start"
        >
          <motion.p
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 2,
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              font-inter
              uppercase
              text-white
              font-light
              leading-[1.1]
              tracking-[-0.03em]
              text-[26px]
              sm:text-[38px]
              md:text-[38px]
              lg:text-[42px]
              max-w-[1200px]
            "
          >
            handcrafted sarees, kurtis,and <br /> ethnic wear designed
            for every &emsp;&emsp;&emsp;
            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;
            <br />
            graceful woman.
          </motion.p>

          {/* BUTTON */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: 0,
              ease: "easeOut",
            }}
            whileHover={{
              backgroundColor: "rgba(255,255,255,1)",
              color: "#000",
              scale: 1.03,
            }}
            className="
              mt-8
              border
              border-white/40
              bg-white/10
              backdrop-blur-md
              px-8
              py-4
              text-[11px]
              uppercase
              tracking-[0.22em]
              text-white
              transition-all
              duration-700
            "
          >
            Explore Collection
          </motion.button>
        </motion.div>
      </div>

      {/* CUTOUT MODEL ABOVE TEXT */}
      <div
        className="
          absolute
          inset-0
          md:z-[10]
          pointer-events-none
          w-full h-screen
        "
        style={{
          backgroundImage: "url(/cutout2.png)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* BOTTOM FADE */}
      <div
        className="
          absolute
          bottom-0
          left-0
          z-[20]
          h-40
          w-full
          bg-gradient-to-t
          from-black
          to-transparent
        "
      />
    </section>
  );
};

export default Hero;