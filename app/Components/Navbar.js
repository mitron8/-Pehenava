"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            {/* NAVBAR */}
            <nav className="fixed top-0 left-0 z-50 w-full px-6 md:px-12 py-7 text-white">
                <div className="flex items-center justify-between">

                    {/* LEFT NAV */}
                    <div className="hidden lg:flex items-center gap-10">
                        {["Collections", "Secret", "About", "FAQ"].map((item) => (
                            <a
                                key={item}
                                href="/"
                                className="
                  font-inter
                  text-[12px]
                  uppercase
                  tracking-[0.14em]
                  font-normal
                  relative
                  opacity-90
                  transition-all
                  duration-300
                  hover:opacity-100
                  after:absolute
                  after:left-0
                  after:-bottom-1
                  after:h-[1px]
                  after:w-0
                  after:bg-white
                  after:transition-all
                  after:duration-500
                  hover:after:w-full
                "
                            >
                                {item}
                            </a>
                        ))}
                    </div>

                    {/* LOGO */}
                    <div className="absolute left-1/2 -translate-x-1/2">
                        <h1
  className="
    font-ballet 
    text-[22px]
    md:text-[38px]
    leading-none
    tracking-[0.01em]
    font-bold
    text-white/80
  "
>
  Pehenava
</h1>
                    </div>

                    {/* RIGHT NAV */}
                    <div className="hidden lg:flex items-center gap-10">
                        {["Search", "Log In", "Cart"].map((item) => (
                            <a
                                key={item}
                                href="/"
                                className="
                  font-inter
                  text-[12px]
                  uppercase
                  tracking-[0.14em]
                  font-normal
                  relative
                  opacity-90
                  transition-all
                  duration-300
                  hover:opacity-100
                  after:absolute
                  after:left-0
                  after:-bottom-1
                  after:h-[1px]
                  after:w-0
                  after:bg-white
                  after:transition-all
                  after:duration-500
                  hover:after:w-full
                "
                            >
                                {item}
                            </a>
                        ))}
                    </div>

                    {/* MOBILE BUTTON */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="lg:hidden z-50"
                    >
                        {menuOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>
                </div>
            </nav>

            {/* MOBILE MENU */}
            <div
                className={`
          fixed
          inset-0
          bg-[#f6f1ea]
          z-40
          flex
          flex-col
          items-center
          justify-center
          gap-8
          transition-all
          duration-500
          ${menuOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                    }
        `}
            >
                {[
                    "Collections",
                    "Secret",
                    "About",
                    "FAQ",
                    "Search",
                    "Log In",
                    "Cart",
                ].map((item) => (
                    <a
                        key={item}
                        href="/"
                        onClick={() => setMenuOpen(false)}
                        className="
              font-inter
              text-lg
              uppercase
              tracking-[0.14em]
            "
                    >
                        {item}
                    </a>
                ))}
            </div>
        </>
    );
};

export default Navbar;