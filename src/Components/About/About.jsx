import React, { useEffect } from "react";
import img1 from "../../assets/abot.jpg";
import { MdDirectionsBike } from "react-icons/md";
import ScrollReveal from "scrollreveal";

function About() {
  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "60px",
      duration: 1500,
      easing: "ease-in-out",
    });

    sr.reveal(".about-image", { origin: "left", delay: 400 });

    sr.reveal(".about-badge", { origin: "top", delay: 600 });
    sr.reveal(".about-title", { origin: "left", delay: 800 });
    sr.reveal(".about-text", { origin: "left", delay: 1000 });
    sr.reveal(".about-button", { origin: "bottom", delay: 1200 });

    return () => sr.destroy();
  }, []);

  return (
    <section className="bg-white" id="about">
      <div className="max-w-7xl mx-auto px-3 py-12">
        <div className="grid grid-cols px-5 md:px-15 lg:px-18 md:grid-cols-2 gap-15 items-cente ">
          {/* Left */}
          <div className="w-full relative about-image">
            <img
              src={img1}
              alt=""
              className="w-full object-cover h-auto rounded-xl"
            />
          </div>

          {/* Right */}
          <div className="">
            <p className="about-badge text-white text-sm shadow-xl  items-center  tracking-wide lg:text-md bg-amber-300 flex justify-center sm:inline-flex rounded-full px-6 p-2 mb-7 sm:mb-4">
              About Us Pick
              <span className="text-black">Me</span>
            </p>
            <h1 className="about-title text-4xl font-bold mb-6 leading lg:text-5xl lg:leading-16 text-center md:text-start ">
              {" "}
              Your Trusted Ride Partner,{" "}
              <span className="text-amber-300">Pick</span>Me
            </h1>
            <p className="about-text text-md leading-7 text-black mb-9 text-center md:text-start tracking-wide">
              {" "}
              Whether you're heading to work, need a quick grocery pickup, or
              exploring the city, PickMe is here to make your journey seamless
              and reliable. We bring you closer to where you need to be, with
              safety and convenience at the heart of everything we do.
            </p>

            <div className="">
              <div className="">
                <p className=""></p>
                <p className=""></p>
              </div>

              <div className="">
                <p className=""></p>
                <p className=""></p>
              </div>

              <div className="">
                <p className=""></p>
                <p className=""></p>
              </div>
            </div>

            <div className="about-button flex flex-row items-center justify-center sm:inline-flex">
              <button className="flex items-center justify-center gap-2 bg-black shadow text-white px-6 py-2 lg:py-3 rounded-full mb-3">
                {" "}
                Book Your Ride Now <MdDirectionsBike />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
