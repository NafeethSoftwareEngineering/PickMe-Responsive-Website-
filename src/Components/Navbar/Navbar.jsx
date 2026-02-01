import React, { useState, useEffect } from "react";
import { IoIosMenu } from "react-icons/io";
import { FaMedapps } from "react-icons/fa";
import { MdOutlineReportGmailerrorred } from "react-icons/md";
import ScrollReveal from "scrollreveal";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "40px",
      duration: 1200,
      easing: "ease-in-out",
    });

    sr.reveal(".nav-logo", { origin: "left", delay: 200 });
    sr.reveal(".nav-links a", { origin: "top", interval: 150, delay: 400 });
    sr.reveal(".nav-btn", { origin: "right", delay: 600 });
    sr.reveal(".menu-btn", { origin: "right", delay: 300 });

    if (isOpen) {
      sr.reveal(".mobile-links a", {
        origin: "top",
        interval: 150,
        delay: 100,
      });
    }

    return () => sr.destroy();
  }, [isOpen]);

  return (
    <nav className="bg-white shadow-lg fixed w-full z-50 ">
      <div className="max-w-7xl mx-auto sm:px-6 lg:px-10">
        <div className="flex justify-between   h-18 items-center px-5">
          {/* Logo */}
          <div className="flex shrink-0 items-center nav-logo">
            <FaMedapps className="text-lg text-amber-300" />
            <h1 className="lg:text-2xl font-bold text-xl text-amber-400">
              Pick<span className="text-black">Me</span>
            </h1>
          </div>

          {/* Nav-link */}
          <div className="hidden md:flex space-x-12 nav-links">
            <a
              onClick={() => scrollToSection("hero")}
              className="text-gray-500 hover:text-black transition cursor-pointer  "
            >
              Home
            </a>

            <a
              onClick={() => scrollToSection("categories")}
              className="text-gray-500 hover:text-black transition cursor-pointer  "
            >
              Offers
            </a>

            <a
              onClick={() => scrollToSection("benifits")}
              className="text-gray-500 hover:text-black transition cursor-pointer "
            >
              Benifits
            </a>

            <a
              onClick={() => scrollToSection("about")}
              className="text-gray-500 hover:text-black transition cursor-pointer "
            >
              About Us
            </a>

            <a
              onClick={() => scrollToSection("contact")}
              className="text-gray-500 hover:text-black transition cursor-pointer "
            >
              Contact Us
            </a>
          </div>

          {/* Login-btn */}
          <div className="hidden md:flex items-center shrink-0 nav-btn">
            <button className=" px-6 py-3 items-center flex gap-1 rounded-full text-sm bg-amber-300 transition text-white">
              Contact Us <MdOutlineReportGmailerrorred />
            </button>
          </div>

          {/* Menu-btn */}
          <div className="flex items-center md:hidden menu-btn">
            <button
              className="cursor-pointer transition-transform duration-300"
              onClick={toggleMenu}
            >
              <IoIosMenu className="text-2xl mt-0.5 " />
            </button>
          </div>
        </div>

        <div
          className={`md:hidden absolute w-full bg-amber-300 text-white text-center shadow overflow-hidden transition-all duration-300 ease-in-out 
            ${isOpen ? "max-h-96 opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-2"} `}
        >
          <div className=" pb-6 pt-4 space-y-6">
            <a className="hover:text-amber-300 transition mb-17 block cursor-pointer">
              Home
            </a>

            <a className="hover:text-amber-300 block transition mb-17 cursor-pointer">
              About
            </a>

            <a className="hover:text-amber-300 block transition mb-17 cursor-pointer">
              Contact
            </a>

            <a className="hover:text-amber-300 block transition mb-17 cursor-pointer">
              Footer
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
