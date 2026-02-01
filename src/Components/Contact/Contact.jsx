import React, { useEffect } from "react";
import { FaMedapps } from "react-icons/fa";
import { LuMousePointerClick } from "react-icons/lu";
import { FiUser } from "react-icons/fi";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { MdOutlineCall } from "react-icons/md";
import ScrollReveal from "scrollreveal";

function Contact() {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "3483a03e-a5d4-49d4-aa49-adeee85ac145");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "50px",
      duration: 1200,
      easing: "ease-in-out",
    });

    sr.reveal(".contact-info", { origin: "left", delay: 400 });

    sr.reveal(".contact-form", { origin: "right", delay: 600 });

    sr.reveal(".contact-form .field", {
      origin: "bottom",
      interval: 200,
      delay: 800,
    });

    return () => sr.destroy();
  }, []);

  return (
    <section className="min-h-screen bg-amber-300 px-15 py-23" id="contact">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:px-17 md:grid-cols-2 gap-16">
        <div className="contact-info">
          <div className="shrink-0 shadow-2xl bg-white inline-flex rounded-full p-2 mb-7 px-4  items-center">
            <FaMedapps className="text-lg text-amber-300" />
            <h1 className="lg:text-2xl font-bold text-xl text-amber-400">
              Pick<span className="text-black">Me</span>
            </h1>
          </div>

          <h1 className="text-xl font-medium tracking-wide mb-7 ">
            Get in touch with us <br />
            We're here to help you <br />
            every step of the way
          </h1>

          <div className="mb-8">
            <h1 className="text-white text-lg font-medium mb-2">
              {" "}
              Call us for quick support
            </h1>
            <p className="text-white text-md font-medium flex items-center gap-1">
              <MdOutlineCall />
              +94 76 025 6464
            </p>
          </div>

          <div className="mb-8">
            <h1 className="text-white text-lg font-medium mb-2">
              {" "}
              Send us an email
            </h1>
            <p className="text-white text-md font-medium flex items-center gap-1">
              <MdEmail />
              nafeethonline@email.com
            </p>
          </div>
        </div>

        <div className="py-10 contact-form">
          <form onSubmit={onSubmit} action="" className="space-y-10">
            <div className="">
              <label
                htmlFor=""
                className="items-center gap-1 text-white font-medium text-md leading-0.5 mb-2 flex"
              >
                <FiUser className="text-md" />
                Your Name
              </label>
              <input
                type="text"
                name="name"
                placeholder=""
                className="w-full border-b border-white text-white outline-none py-2"
              />
            </div>

            <div className="">
              <label
                htmlFor=""
                className="flex items-center gap-1 text-white font-medium text-md leading-0.5 mb-2"
              >
                <MdOutlineCall className="text-md" />
                Mobile Number
              </label>
              <input
                name="number"
                type="text"
                placeholder=""
                className="w-full border-b  border-white text-white outline-none py-2"
              />
            </div>

            <div className="">
              <label
                htmlFor=""
                className="flex items-center gap-1 text-white font-medium text-md leading-0.5 mb-2"
              >
                <MdEmail className="text-md" />
                Write your message here
              </label>
              <textarea
                rows={5}
                name="message"
                className="
      w-full
      bg-transparent
      border-b
      border-white

      text-white
      placeholder-white/60

      outline-none
      focus:outline-none

      ring-0
      focus:ring-0

      py-2
      resize-none
    "
              ></textarea>
            </div>

            <div className="flex items-center ">
              <button className="flex items-center gap-1 hover:shadow-2xl bg-black text-white px-6 py-2 rounded-full">
                Send Message <LuMousePointerClick />
              </button>
            </div>
          </form>
          <span className="mt-5 block text-white">{result}</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
