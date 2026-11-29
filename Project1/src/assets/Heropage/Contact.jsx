import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SlLocationPin } from "react-icons/sl";
import { FaClockRotateLeft } from "react-icons/fa6";
import { MdHeadsetMic, MdOutlineContactPhone, MdOutlineMail } from "react-icons/md";
import { IoLogoWhatsapp } from "react-icons/io";
import Footer from "./Footer";

const Contact = () => {
  const wave1 = useRef(null);
  const wave2 = useRef(null);

  useEffect(() => {
    gsap.to(wave1.current, { x: -120, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(wave2.current, { x: -260, duration: 10, repeat: -1, yoyo: true, ease: "sine.inOut" });
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "4da2bd5d-c7c3-4043-ab74-a4d0e6239703");
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(formData)),
    }).then((r) => r.json());
    if (res.success) { alert("Message sent successfully! 🎉"); event.target.reset(); }
    else alert("Something went wrong. Please try again.");
  };

  const glassStyle = {
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1.5px solid rgba(109,40,217,0.13)",
    boxShadow: "0 4px 32px rgba(109,40,217,0.08)",
  };

  const infoCards = [
    {
      icon: <SlLocationPin size={28} className="text-violet-500" />,
      title: "Office Location",
      desc: "4140 Parker Rd,\nAllentown, New Mexico 31134",
    },
    {
      icon: <FaClockRotateLeft size={28} className="text-indigo-500" />,
      title: "Business Hours",
      desc: "Sunday – Friday: 10am – 6pm\nSaturday: 10am – 2pm",
    },
    {
      icon: <MdHeadsetMic size={28} className="text-violet-500" />,
      title: "Contact",
      desc: "+91 7676344096\nibooks7676@gmail.com",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] dark:bg-slate-950 overflow-x-hidden">

      {/* Animated background waves */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg ref={wave1} viewBox="0 0 1440 220" className="absolute w-[200%] top-10 opacity-30">
          <path d="M0,160 C200,60 400,260 600,160 S1000,60 1200,160 S1600,260 1800,160"
            stroke="#6D28D9" strokeWidth="2" fill="transparent" />
        </svg>
        <svg ref={wave2} viewBox="0 0 1440 320" className="absolute w-[200%] top-24 opacity-20">
          <path d="M0,180 C250,80 450,280 650,180 S1050,80 1250,180 S1650,280 1850,180"
            stroke="#4F46E5" strokeWidth="1.8" fill="transparent" />
        </svg>
      </div>

      {/* Hero Header */}
      <div className="relative bg-gradient-to-r from-violet-700 via-indigo-700 to-violet-800 py-16 px-4 overflow-hidden">
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-400/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl shadow-violet-900/40"
              style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
              <MdOutlineContactPhone size={32} className="text-white" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            Contact Us
          </h1>
          <p className="text-violet-200 text-base md:text-lg leading-relaxed max-w-2xl mx-auto px-2">
            We'd love to hear from you — whether you have a question, feedback,
            or need help finding your next favourite book.
          </p>
        </div>
      </div>

      {/* Info cards */}
      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10 px-4">
        {infoCards.map(({ icon, title, desc }) => (
          <div key={title} className="rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1" style={glassStyle}>
            <div className="w-12 h-12 rounded-xl bg-violet-50 dark:bg-violet-900/20 flex items-center justify-center mb-4">
              {icon}
            </div>
            <h3 className="font-bold text-base text-slate-800 dark:text-white mb-2">{title}</h3>
            <p className="text-slate-800 dark:text-slate-800 text-sm leading-relaxed whitespace-pre-line">{desc}</p>
          </div>
        ))}
      </div>

      {/* Form + Contact Info */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col lg:flex-row gap-8 mt-10 mb-16 px-4">

        {/* Form */}
        <form onSubmit={onSubmit} className="flex-1 rounded-2xl p-6 sm:p-8" style={glassStyle}>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-6">Send a Message</h2>
          <div className="space-y-4">
            <input type="text" name="name" placeholder="Your Name" required className="input-field" />
            <input type="email" name="email" placeholder="Your Email" required className="input-field" />
            <textarea name="message" placeholder="Your Message" required rows={5}
              className="input-field resize-none" />
            <button type="submit" className="btn-primary w-full py-3 text-base">
              Send Message
            </button>
          </div>
        </form>

        {/* Info panel */}
        <div className="flex-1 rounded-2xl p-6 sm:p-8 flex flex-col justify-center" style={glassStyle}>
          <p className="text-sm font-bold text-violet-500 uppercase tracking-widest mb-2">Have a Query?</p>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white mb-4 leading-tight">
            Let's Talk Books
          </h2>
          <p className="text-slate-800 dark:text-slate-800 text-sm leading-relaxed mb-8">
            Every great story starts with a conversation. Reach out to us for
            support, suggestions, or to discover your next favourite read.
          </p>

          <div className="space-y-4">
            {[
              { icon: <MdOutlineMail size={18} className="text-violet-500" />, text: "ibooks7676@gmail.com" },
              { icon: <IoLogoWhatsapp size={18} className="text-emerald-500" />, text: "897009XXXXX" },
              { icon: <MdOutlineContactPhone size={18} className="text-violet-800" />, text: "+91 7676344096" },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-3 p-3 rounded-xl bg-violet-50/60 dark:bg-violet-900/10">
                <div className="w-8 h-8 rounded-lg bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm flex-shrink-0">
                  {icon}
                </div>
                <span className="text-slate-800 dark:text-slate-300 text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;