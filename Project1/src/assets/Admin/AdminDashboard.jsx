import React, { useState } from "react";
import AdminProfile from "./AdminProfile";
import Orders from "./Orders";
import ManageBooks from "./ManageBooks";
import { FaUser, FaBoxOpen, FaBook, FaSignOutAlt } from "react-icons/fa";
import { BookOpen } from "lucide-react";

const AdminDashboard = () => {
  const [activePage, setActivePage] = useState("profile");

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const navItems = [
    { key: "profile", label: "Profile",      icon: <FaUser size={16} /> },
    { key: "orders",  label: "All Orders",   icon: <FaBoxOpen size={16} /> },
    { key: "books",   label: "Manage Books", icon: <FaBook size={16} /> },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen w-full bg-[#F8FAFC] dark:bg-slate-950 overflow-hidden">

      {/* ── Sidebar / Top Nav ── */}
      <div className="
        w-full md:w-64 shrink-0
        flex flex-row md:flex-col
        items-center md:items-stretch
        justify-around md:justify-start
        sticky top-0 z-50
        px-3 py-3 md:px-5 md:py-6
        shadow-lg md:shadow-none
        border-b md:border-b-0 md:border-r
        border-violet-200 dark:border-violet-900/40
        md:min-h-screen
      "
        style={{
          background: "linear-gradient(160deg, #6D28D9 0%, #4F46E5 100%)",
        }}
      >
        {/* Logo area — desktop only */}
        <div className="hidden md:flex items-center gap-3 mb-10 px-2">
          <img src="/Logo.png" alt="IBooks" className="h-12 w-auto rounded-full object-contain" />
          <div>
            <p className="text-white text-xs font-bold uppercase tracking-widest opacity-70">Admin</p>
            <p className="text-white font-black text-lg leading-tight">Dashboard</p>
          </div>
        </div>

        {/* Nav items */}
        <div className="flex flex-row md:flex-col gap-1 w-full md:w-auto">
          {navItems.map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => setActivePage(key)}
              className={`
                flex flex-col md:flex-row items-center md:items-center
                gap-1 md:gap-3
                px-2 md:px-4 py-2 md:py-3
                rounded-xl font-semibold text-xs md:text-sm
                transition-all duration-200 w-auto md:w-full
                ${activePage === key
                  ? "bg-white/25 text-white shadow-md"
                  : "text-violet-100 hover:bg-white/15 hover:text-white"
                }
              `}
            >
              <span className={`${activePage === key ? "text-white" : "text-violet-200"}`}>{icon}</span>
              <span className="hidden sm:inline md:inline whitespace-nowrap">{label}</span>
            </button>
          ))}
        </div>

        {/* Logout — pushed to bottom on desktop */}
        <div className="hidden md:block mt-auto pt-6 border-t border-white/15 w-full">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-semibold text-sm text-red-200 hover:bg-red-500/25 hover:text-white transition-all duration-200"
          >
            <FaSignOutAlt size={16} />
            Logout
          </button>
        </div>

        {/* Logout — inline on mobile */}
        <button
          onClick={logout}
          className="md:hidden flex flex-col items-center gap-1 px-2 py-2 rounded-xl text-xs text-red-200 hover:bg-red-500/25 transition"
        >
          <FaSignOutAlt size={16} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>

      {/* ── Main Content ── */}
      <div className="flex-1 overflow-y-auto min-h-screen bg-[#F8FAFC] dark:bg-slate-950">

        {/* Top breadcrumb bar */}
        <div className="px-4 md:px-8 py-4 border-b border-violet-100 dark:border-violet-900/30 flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Admin</span>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          <span className="text-xs font-bold text-violet-600 dark:text-violet-400 capitalize">{activePage}</span>
        </div>

        <div className="p-4 md:p-8">
          {activePage === "profile" && <AdminProfile />}
          {activePage === "orders"  && <Orders />}
          {activePage === "books"   && <ManageBooks />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
