import { FaMedapps } from "react-icons/fa";
import React, { useEffect } from "react";
import ScrollReveal from "scrollreveal";

function Footer() {
  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "50px",
      duration: 1200,
      easing: "ease-in-out",
    });

    sr.reveal(".footer-logo-desc", { origin: "left", delay: 400 });
    sr.reveal(".footer-company", { origin: "bottom", delay: 600 });
    sr.reveal(".footer-contact", { origin: "right", delay: 800 });
    sr.reveal(".footer-bottom", { origin: "top", delay: 1000 });

    return () => sr.destroy();
  }, []);
  return (
    <footer className="bg-white pt-17 " id="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-23 grid grid-cols-1 md:grid-cols-3 gap-12 ">
        {/* Logo */}
        <div className="footer-logo-desc">
          <div className="shrink-0   inline-flex  p-2 mb-7  items-center">
            <FaMedapps className="text-lg text-amber-300" />
            <h1 className="lg:text-2xl font-bold text-xl text-amber-400">
              Pick<span className="text-black">Me</span>
            </h1>
          </div>

          {/* Desc */}
          <p className="leading-relaxed text-md tracking-wide  text-gray-500 hover:text-black transition">
            {" "}
            PickMe is a fast and reliable ride-hailing service that helps you
            book rides anytime, anywhere. Enjoy safe, affordable, and convenient
            transportation with professional drivers and real-time tracking.
          </p>
        </div>

        {/* Company */}
        <div className="footer-company">
          <h2 className="text-lg font-medium text-amber-300 mb-3">Company</h2>
          <ul className="space-y-3 text-gray-500 ">
            <li className="hover:text-black transition cursor-pointer">Home</li>
            <li className="hover:text-black transition cursor-pointer">
              Book a Ride
            </li>
            <li className="hover:text-black transition cursor-pointer">
              Become a Driver
            </li>
            <li className="hover:text-black transition cursor-pointer">
              Help & Support
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h2 className="text-lg font-medium text-amber-300 mb-3">Contact</h2>
          <ul className="space-y-3  text-gray-500">
            <li className="flex ">
              <p className=""></p>
              <span className="hover:text-black transition cursor-pointer">
                {" "}
                123 Colombo <br />
                Matara-01 Road
              </span>
            </li>
            <li className="flex  ">
              <p className=""></p>
              <span className="hover:text-black transition cursor-pointer">
                +94 76 025 6464
              </span>
            </li>
            <li className="flex ">
              {" "}
              <p className=""></p>
              <span className="hover:text-black transition cursor-pointer">
                Support@PickMe.com
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom - Bar */}
      <div className="border-t border-gray-200 mt-16 px-15 footer-bottom">
        <div className="max-w-7xl mx-auto px-6  py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p className="">© 2026 PickMe. All rights reserved.</p>
          <p className="">Designed & Developed in Sri Lanka by Nafeeth.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
