"use client";

import React, { useState, useEffect } from "react";

import {
  Menu,
  X,
  Search,
  ShoppingBag,
  User,
} from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const [showNavbar, setShowNavbar] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // navbar background
      setScrolled(currentScrollY > window.innerHeight * 0.7);

      // navbar show/hide
      if (currentScrollY < 50) {
        setShowNavbar(true);
      } else if (currentScrollY > lastScrollY) {
        // scrolling down
        setShowNavbar(false);
      } else {
        // scrolling up
        setShowNavbar(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`
          fixed
          top-0
          left-0
          z-50
          w-full

          transition-all
          duration-700

          ${
            showNavbar
              ? "translate-y-0"
              : "-translate-y-full"
          }

          ${
            scrolled
              ? "bg-black/80 backdrop-blur-xl border-b border-white/10"
              : "bg-transparent"
          }
        `}
      >
        {/* readability fade */}
        <div
          className="
            absolute
            inset-0

            h-[140px]

            bg-gradient-to-b
            from-black/70
            via-black/30
            to-transparent

            pointer-events-none
          "
        />

        <div
          className="
            relative
            z-10

            max-w-[1600px]
            mx-auto

            px-4
            md:px-8
            lg:px-10

            h-[74px]
            md:h-[86px]

            flex
            items-center
            justify-between
          "
        >
          {/* LEFT */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* mobile menu */}
            <button
              onClick={() => setMenuOpen(true)}
              className="
                lg:hidden

                text-white

                transition-all
                duration-700
              "
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>

            {/* desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              {[
                "New Arrivals",
                "Wedding",
                "Sarees",
                "Collections",
              ].map((item) => (
                <a
                  key={item}
                  href="/"
                  className="
                    relative

                    text-[11px]

                    uppercase

                    tracking-[0.22em]

                    text-white/90

                    transition-all
                    duration-500

                    hover:text-[#f0d2cb]
                  "
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* LOGO */}
          <div
            className="
              absolute
              left-1/2
              -translate-x-1/2
            "
          >
            <h1
              className="
                font-ballet

                text-[28px]
                md:text-[42px]

                leading-none

                text-white

                transition-all
                duration-700
              "
            >
              Pehenava
            </h1>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* search */}
            <div
              className="
                hidden
                md:flex

                items-center

                w-[180px]
                lg:w-[240px]

                border
                border-white/10

                bg-white/10
                backdrop-blur-md

                px-4
                py-2.5

                transition-all
                duration-700
              "
            >
              <Search
                size={16}
                strokeWidth={1.5}
                className="
                  text-white/70

                  transition-all
                  duration-700
                "
              />

              <input
                type="text"
                placeholder="Search"
                className="
                  w-full

                  bg-transparent

                  ml-3

                  text-[13px]

                  text-white

                  outline-none

                  placeholder:text-white/40

                  transition-all
                  duration-700
                "
              />
            </div>

            {/* cart */}
            <button
              className="
                relative

                flex
                items-center
                justify-center

                w-10
                h-10

                text-white/80

                transition-all
                duration-700

                hover:text-[#f0d2cb]
              "
            >
              <ShoppingBag size={19} strokeWidth={1.5} />

              {/* cart count */}
              <span
                className="
                  absolute
                  -top-0.5
                  -right-0.5

                  flex
                  items-center
                  justify-center

                  w-4
                  h-4

                  rounded-full

                  bg-[#7a4e42]

                  text-white

                  text-[9px]
                "
              >
                2
              </span>
            </button>

            {/* account */}
            <button
              className="
                hidden
                sm:flex

                items-center
                justify-center

                w-10
                h-10

                text-white/80

                transition-all
                duration-700

                hover:text-[#f0d2cb]
              "
            >
              <User size={19} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`
          fixed
          inset-0
          z-[60]

          bg-black

          transition-all
          duration-500

          ${
            menuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }
        `}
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

        {/* top */}
        <div
          className="
            relative
            z-10

            flex
            items-center
            justify-between

            px-5

            h-[74px]

            border-b
            border-white/10
          "
        >
          <h1
            className="
              font-ballet

              text-white

              text-[34px]
            "
          >
            Pehenava
          </h1>

          <button
            onClick={() => setMenuOpen(false)}
            className="text-white"
          >
            <X size={26} strokeWidth={1.5} />
          </button>
        </div>

        {/* mobile search */}
        <div className="relative z-10 px-5 pt-6">
          <div
            className="
              flex
              items-center

              border
              border-white/10

              bg-white/10
              backdrop-blur-md

              px-4
              py-3
            "
          >
            <Search
              size={17}
              strokeWidth={1.5}
              className="text-white/70"
            />

            <input
              type="text"
              placeholder="Search products"
              className="
                w-full

                bg-transparent

                ml-3

                text-sm

                outline-none

                text-white

                placeholder:text-white/40
              "
            />
          </div>
        </div>

        {/* links */}
        <div
          className="
            relative
            z-10

            flex
            flex-col

            px-5
            pt-10

            gap-7
          "
        >
          {[
            "New Arrivals",
            "Wedding Collection",
            "Sarees",
            "Lehengas",
            "Kurtis",
            "Sale",
            "Account",
          ].map((item, index) => (
            <a
              key={index}
              href="/"
              onClick={() => setMenuOpen(false)}
              className="
                text-white

                text-[14px]

                uppercase

                tracking-[0.22em]

                transition-all
                duration-500

                hover:text-[#f0d2cb]
              "
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;