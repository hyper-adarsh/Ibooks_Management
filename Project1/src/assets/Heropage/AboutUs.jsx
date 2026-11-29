import React from "react";
import Footer from "./Footer";
import { BookOpen, Zap, Users, Star, TrendingUp, Award } from "lucide-react";

const AboutUs = () => {
  const glassStyle = {
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1.5px solid rgba(109,40,217,0.13)",
    boxShadow: "0 4px 32px rgba(109,40,217,0.08)",
  };

  const features = [
    {
      icon: <BookOpen size={24} className="text-violet-500" />,
      title: "Huge Collection",
      desc: "Explore thousands of books across genres — fiction, romance, fantasy, science, and more.",
      color: "from-violet-500 to-indigo-500",
    },
    {
      icon: <Zap size={24} className="text-indigo-500" />,
      title: "Fast & Easy",
      desc: "A smooth shopping experience with quick checkout and reliable delivery at your doorstep.",
      color: "from-indigo-500 to-sky-500",
    },
    {
      icon: <Users size={24} className="text-violet-500" />,
      title: "Our Community",
      desc: "Join thousands of readers worldwide, share reviews, and celebrate the joy of reading.",
      color: "from-violet-500 to-pink-500",
    },
    {
      icon: <Star size={24} className="text-amber-500" />,
      title: "Top Rated",
      desc: "Curated selections rated highly by our reader community — only the best make it in.",
      color: "from-amber-400 to-orange-500",
    },
    {
      icon: <TrendingUp size={24} className="text-emerald-500" />,
      title: "Best Prices",
      desc: "We believe great books shouldn't cost a fortune. Our prices are always competitive.",
      color: "from-emerald-400 to-teal-500",
    },
    {
      icon: <Award size={24} className="text-violet-500" />,
      title: "Trusted Since 2020",
      desc: "Over 20,000 happy readers trust IBooks for their reading needs every single day.",
      color: "from-violet-500 to-indigo-500",
    },
  ];

  const stats = [
    { value: "10K+", label: "Books" },
    { value: "20K+", label: "Readers" },
    { value: "4.9★", label: "Rating" },
    { value: "150+", label: "Genres" },
  ];

  return (
    <div className="w-full min-h-screen bg-[#F8FAFC] dark:bg-slate-950 overflow-x-hidden">

      {/* Hero */}
      <div className="relative bg-gradient-to-r from-violet-700 via-indigo-700 to-violet-800 py-20 px-4 overflow-hidden">
        <div className="absolute -top-16 -right-16 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-indigo-400/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative max-w-3xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold bg-white/15 text-violet-100 mb-6 uppercase tracking-widest">
            Our Story
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-5">
            About <span className="bg-gradient-to-r from-violet-200 to-sky-200 bg-clip-text text-transparent">IBooks</span>
          </h1>
          <p className="text-violet-200 text-base md:text-lg leading-relaxed max-w-2xl mx-auto px-2">
            Welcome to <span className="font-bold text-white">IBooks</span> — your favourite place to discover and enjoy books.
            Our mission is simple: connect readers with stories that inspire, entertain, and transform.
          </p>
        </div>
      </div>

      {/* Stats band */}
      <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="rounded-2xl p-5 text-center" style={glassStyle}>
              <p className="text-2xl sm:text-3xl font-black"
                style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {value}
              </p>
              <p className="text-xs text-slate-800 dark:text-slate-800 font-semibold mt-1 uppercase tracking-wide">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features grid */}
      <div className="max-w-5xl mx-auto px-4 mt-14">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white">
            Why Choose <span className="gradient-text">IBooks?</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">Everything you need for a great reading experience</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon, title, desc, color }) => (
            <div key={title} className="rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 group" style={glassStyle}>
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                <span className="text-white">{icon}</span>
              </div>
              <h3 className="font-bold text-slate-800 dark:text-white text-base mb-2">{title}</h3>
              <p className="text-slate-800 dark:text-slate-800 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Community banner */}
      <div className="max-w-5xl mx-auto px-4 mt-14 mb-16">
        <div className="rounded-3xl overflow-hidden" style={{
          background: "linear-gradient(135deg, #6D28D9, #4F46E5)",
          boxShadow: "0 8px 48px rgba(109,40,217,0.3)"
        }}>
          <div className="flex flex-col md:flex-row items-center gap-8 p-8 md:p-12">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Community"
              className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/20 p-2 shadow-xl flex-shrink-0"
            />
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-black text-white mb-3">
                20,000+ Readers Connected
              </h3>
              <p className="text-violet-200 text-sm md:text-base leading-relaxed max-w-xl">
                We are more than just a bookstore — we are a global community of readers who share
                a love for stories, knowledge, and imagination. Join us today and find your next great read.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutUs;