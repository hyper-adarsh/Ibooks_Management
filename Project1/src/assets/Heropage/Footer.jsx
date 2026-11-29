import React from 'react'
import { MdOutlineMail, MdOutlineLocalPhone } from "react-icons/md"
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-violet-950 via-indigo-950 to-slate-950 text-white overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="space-y-5">
          <div className="flex items-center">
            <img
              src="/Logo.png"
              alt="IBooks Logo"
              className="h-14 w-auto object-contain rounded-full"
            />
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            Ever wanted to buy a book but couldn't because it was too expensive?
            Worry not! IBooks brings you the best reads at the best prices —
            your one-stop digital bookstore.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-gradient-to-br hover:from-violet-500 hover:to-indigo-500 flex items-center justify-center text-white transition-all duration-300 hover:scale-110">
              <FaFacebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-gradient-to-br hover:from-pink-500 hover:to-rose-500 flex items-center justify-center text-white transition-all duration-300 hover:scale-110">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-gradient-to-br hover:from-sky-500 hover:to-blue-600 flex items-center justify-center text-white transition-all duration-300 hover:scale-110">
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>

        {/* Legal */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest text-violet-300 mb-5">Legal</h3>
          <ul className="space-y-3 text-sm">
            {["About Us","Contact Us","Disclaimer","Wholesale","Cookie Policy"].map(item => (
              <li key={item}>
                <a href="#" className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest text-violet-300 mb-5">Help</h3>
          <ul className="space-y-3 text-sm">
            {["Career","FAQs","Privacy Policy","Terms & Conditions","Refund Policy"].map(item => (
              <li key={item}>
                <a href="#" className="text-slate-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest text-violet-300 mb-5">Support</h3>
          <div className="space-y-4 text-sm">
            <a href="tel:+917676344096" className="flex items-center gap-3 text-slate-300 hover:text-white transition group">
              <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center group-hover:bg-violet-500/40 transition">
                <MdOutlineLocalPhone size={16} />
              </div>
              +91 7676 344096
            </a>
            <a href="mailto:ibooks7676@gmail.com" className="flex items-center gap-3 text-slate-300 hover:text-white transition group">
              <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center group-hover:bg-violet-500/40 transition">
                <MdOutlineMail size={16} />
              </div>
              ibooks7676@gmail.com
            </a>
            
            {/* Newsletter */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-xs text-violet-300 font-semibold mb-2">Stay updated</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-slate-400 text-xs outline-none focus:border-violet-400"
                />
                <button className="px-3 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold rounded-lg hover:shadow-lg hover:shadow-violet-500/30 transition">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} IBooks. All rights reserved.</p>
          <p className="text-xs">Made with <span className="text-violet-400">♥</span> for book lovers</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
