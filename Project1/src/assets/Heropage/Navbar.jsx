import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, User } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.reduce((sum, i) => sum + (i.quantity || 1), 0));
  }, [location]);

  const navLinks = [
    { to: "/Home",    label: "Home" },
    { to: "/Allbooks", label: "Books" },
    { to: "/Contact",  label: "Contact" },
    { to: "/AboutUs",  label: "About" },
  ];

  const isActive = (path) => location.pathname.toLowerCase() === path.toLowerCase();

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg shadow-violet-500/10"
            : "bg-white/60 dark:bg-slate-900/60 backdrop-blur-md"
        } border-b border-violet-100 dark:border-violet-900/40`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-3 sm:px-4 md:px-8 h-16">
          {/* Logo — original image */}
          <Link to="/home" className="flex items-center group flex-shrink-0">
            <img
              src="/Logo.png"
              alt="IBooks Logo"
              className="h-12 w-auto object-contain rounded-full group-hover:opacity-90 transition-opacity"
            />
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex list-none gap-1 items-center">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`relative px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 ${
                    isActive(link.to)
                      ? "text-violet-700 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/30"
                      : "text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20"
                  }`}
                >
                  {link.label}
                  {isActive(link.to) && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/Cart"
              className="relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all duration-200 font-semibold flex items-center gap-1.5"
            >
              <ShoppingCart size={20} />
              <span className="hidden lg:inline text-sm font-semibold">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-violet-600 to-indigo-600 text-white text-[10px] font-black rounded-full flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/Profile"
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all duration-200 flex items-center gap-1.5"
            >
              <User size={20} />
              <span className="hidden lg:inline text-sm font-semibold">Profile</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="md:hidden animate-slideDown bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-violet-100 dark:border-violet-900/40 px-4 py-5 shadow-xl">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                      isActive(link.to)
                        ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white"
                        : "text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-violet-900/20"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  to="/Cart"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition"
                >
                  <ShoppingCart size={18} /> Cart
                  {cartCount > 0 && (
                    <span className="ml-auto w-5 h-5 bg-gradient-to-br from-violet-600 to-indigo-600 text-white text-[10px] font-black rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </li>

              <li>
                <Link
                  to="/Profile"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm text-slate-700 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition"
                >
                  <User size={18} /> Profile
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>

      <div className="pt-16" />
    </>
  );
};

export default Navbar;
