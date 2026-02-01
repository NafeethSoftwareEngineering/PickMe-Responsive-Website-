import React, { useEffect } from "react";
import bigimg from "../../assets/1.png";
import smallImg from "../../assets/3.jpg";
import { FaAppStoreIos } from "react-icons/fa6";
import { FiAward } from "react-icons/fi";
import { MdArrowOutward } from "react-icons/md";
import ScrollReveal from "scrollreveal";

function Hero() {
  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "60px",
      duration: 1500,
      easing: "ease-in-out",
    });

    sr.reveal(".hero-badge", { origin: "top", delay: 400 });
    sr.reveal(".hero-title", { origin: "left", delay: 700 });
    sr.reveal(".hero-subtitle", { origin: "left", delay: 1000 });
    sr.reveal(".hero-buttons", { origin: "bottom", delay: 1300 });
    sr.reveal(".hero-bigimg", { origin: "right", delay: 900 });
    sr.reveal(".hero-smallimg", { origin: "bottom", delay: 1200 });

    return () => sr.destroy();
  }, []);

  return (
    <section className="bg-white sm:pt-20" id="hero">
      <div className="max-w-7xl mx-auto px-3 py-23 md:py-12">
        <div className="grid grid-cols px-5 md:px-12 lg:px-17 md:grid-cols-2 gap-15 items-center">
          {/* Left */}

          <div className="">
            <h2 className="text-white hero-badge text-sm shadow-xl  tracking-wide lg:text-md items-center gap-1 bg-amber-300 flex justify-center sm:inline-flex rounded-full p-2 mb-8">
              <FiAward />
              Sri Lanka’s #1 Ride Hailing App
            </h2>

            {/* Main - title */}
            <h1 className=" hero-title text-4xl font-bold mb-6 leading lg:text-5xl  lg:leading-15   text-center md:text-start">
              <span className="text-amber-300">Pick</span>Me Sri Lanka <br />
              <span className="text-amber-300">Your Ride, Your Way</span>
            </h1>

            {/* Sub - title */}
            <p className="hero-subtitle text-md leading-7 text-black mb-9 text-center md:text-start tracking-wide ">
              Get safe, affordable, and reliable rides anywhere in Sri Lanka
              with PickMe. Book taxis, tuk-tuks, and more in just a few taps.
            </p>

            {/* Buttons */}
            <div className="hero-buttons flex  flex-col sm:flex-row gap-4 mb-6">
              <button className="flex items-center justify-center gap-1 bg-amber-300 shadow text-white px-6 py-2 rounded-full mb-3">
                Hire Now <MdArrowOutward />
              </button>

              <button className="flex items-center justify-center gap-2 bg-black shadow text-white px-6 py-2 lg:py-3 rounded-full mb-3">
                Download App <FaAppStoreIos className="text-lg" />
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="w-full relative">
            <img
              src={bigimg}
              alt=""
              className="hero-bigimg w-full object-cover h-auto rounded-xl"
            />
            <img
              src={smallImg}
              alt=""
              className="hero-smallimg absolute bottom-5 lg:w-35 lg:h-35 w-24 h-24 right-5 object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
