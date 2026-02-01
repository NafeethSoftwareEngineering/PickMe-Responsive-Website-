import React, { useEffect } from "react";
import { FaMoneyCheck } from "react-icons/fa";
import { MdDriveEta } from "react-icons/md";
import { FaMapMarkedAlt } from "react-icons/fa";
import { TbSos } from "react-icons/tb";
import { RiCalendarScheduleLine } from "react-icons/ri";
import { CiDroplet } from "react-icons/ci";
import { VscFeedback } from "react-icons/vsc";
import { MdSupportAgent } from "react-icons/md";
import { GoGift } from "react-icons/go";
import ScrollReveal from "scrollreveal";

const Benifit = [
  {
    icon: <FaMoneyCheck />,
    title: "Affordable Rides",
  },

  {
    icon: <MdDriveEta />,
    title: "Variety of Vehicles",
  },

  {
    icon: <FaMapMarkedAlt />,
    title: "Route Tracking",
  },

  {
    icon: <TbSos />,
    title: "Emergency Support",
  },

  {
    icon: <RiCalendarScheduleLine />,
    title: "Schedule Rides",
  },

  {
    icon: <CiDroplet />,
    title: "Clean & Hygienic",
  },

  {
    icon: <VscFeedback />,
    title: "Customer Feedback",
  },

  {
    icon: <MdSupportAgent />,
    title: "24/7 Support",
  },

  {
    icon: <GoGift />,
    title: "Special Offers",
  },
];

function Benifits() {
  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "40px",
      duration: 1000,
      easing: "ease-in-out",
    });

    sr.reveal(".benefit-card", {
      origin: "bottom",
      delay: 400,
      interval: 200,
    });

    return () => sr.destroy();
  }, []);
  return (
    <section className="w-full bg-white py-12 px-7 lg:px-25" id="benifits">
      <div className=" max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Benifit.map((item, index) => (
          <div
            className="benefit-card bg-white  rounded-xl shadow-sm p-6 flex flex-col items-center text-center hover:shadow-md transition"
            key={index}
          >
            <span className="mb-4 text-3xl text-yellow-500 rounded-full bg-amber-100 p-2 md:text-4xl">
              {item.icon}
            </span>
            <p className="text-sm font-medium text-gray-700">{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Benifits;
