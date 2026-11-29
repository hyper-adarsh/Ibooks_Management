import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const Firstpage = () => {
  const containerRef = useRef(null);
  const boxRef = useRef(null);
  const orb1Ref = useRef(null);
  const orb2Ref = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(orb1Ref.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }
    )
    .fromTo(orb2Ref.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" },
      "-=0.8"
    )
    .fromTo(boxRef.current,
      { opacity: 0, scale: 0.85, y: 60 },
      { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: "back.out(1.7)" },
      "-=0.5"
    );
  }, []);

  return (
    <div ref={containerRef} className="w-screen h-screen relative overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="/books.mp4"
        autoPlay
        loop
        muted
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-950/80 via-indigo-900/70 to-slate-900/80 z-[1]" />

      {/* Decorative orbs */}
      <div
        ref={orb1Ref}
        className="absolute top-[-10%] left-[-10%] w-[55vw] h-[55vw] max-w-[600px] max-h-[600px] rounded-full bg-violet-500/20 blur-3xl pointer-events-none z-[2]"
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] rounded-full bg-indigo-400/20 blur-3xl pointer-events-none z-[2]"
      />

      {/* Content */}
      <div className="relative z-10 h-screen w-full flex items-center justify-center px-4">
        <div
          ref={boxRef}
          className="max-w-sm sm:max-w-md w-full p-6 sm:p-10 rounded-3xl text-center mx-auto"
          style={{
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.18)',
            boxShadow: '0 8px 64px rgba(109,40,217,0.35)',
          }}
        >
          {/* Logo */}
          <div className="flex justify-center mb-5">
            <img
              src="/Logo.png"
              alt="IBooks Logo"
              className="h-16 w-auto object-contain rounded-full shadow-xl shadow-violet-500/30"
            />
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white drop-shadow-lg mb-4 leading-tight">
            Discover books that{" "}
            <span className="bg-gradient-to-r from-violet-300 to-sky-300 bg-clip-text text-transparent">
              shape your thinking
            </span>
          </h1>

          <p className="text-slate-200 text-base md:text-lg mb-8 leading-relaxed">
            A digital bookstore for{" "}
            <span className="text-violet-300 font-semibold">readers</span>,{" "}
            <span className="text-sky-300 font-semibold">learners</span>, and{" "}
            <span className="text-indigo-300 font-semibold">dreamers</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="w-full sm:w-auto">
              <button className="btn-primary w-full text-base py-3 px-10">
                Login
              </button>
            </Link>

            <Link to="/singup" className="w-full sm:w-auto">
              <button
                className="w-full px-10 py-3 rounded-2xl font-bold text-base text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  border: '1.5px solid rgba(255,255,255,0.35)',
                }}
              >
                Sign Up
              </button>
            </Link>
          </div>

          <p className="mt-6 text-xs text-slate-400">
            ✨ Start Today — Join thousands of readers
          </p>
        </div>
      </div>
    </div>
  );
};

export default Firstpage;
