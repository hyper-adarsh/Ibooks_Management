import React, { useState, useEffect, useRef } from "react";
import { MdOutlineMail, MdOutlineLocalPhone } from "react-icons/md";
import { FaFacebook } from "react-icons/fa6";
import { AiFillTwitterCircle } from "react-icons/ai";
import { GiBurningBook } from "react-icons/gi";
import { gsap } from "gsap";
import { FaUser, FaBoxOpen, FaSignOutAlt, FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Settings, Package, Star } from "lucide-react";

const Profile = ({ setPage }) => {
  const [tab, setTab] = useState("profile");
  const [profileView, setProfileView] = useState("details");
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("darkMode", "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("darkMode", "false");
    }
  }, [isDarkMode]);

  const [user, setUser] = useState({ name: "Adarsha T", email: "adarsh7676t@gmail.com", address: "Karnataka, India", password: "" });
  const [favorites, setFavorites] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser((prev) => ({
        ...prev,
        name: parsedUser.name || prev.name,
        email: parsedUser.email || prev.email,
        address: parsedUser.address || prev.address,
        phone: parsedUser.phone || "",
      }));

      fetch(`https://localhost:7124/api/Orders/user/${parsedUser.email}`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setOrders(data.map((o) => ({
              id: o.orderId, title: o.bookTitle, description: "", price: o.price, status: o.status, mode: "Online",
            })));
          }
        }).catch(console.error);

      fetch(`https://localhost:7124/api/Favorites/user/${parsedUser.email}`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setFavorites(data.map(fav => ({
              id: fav.favoriteId, title: fav.bookTitle, description: fav.description || "", price: fav.price || 0, image: fav.image || ""
            })));
          }
        }).catch(console.error);
    }

    if (scrollRef.current) {
      gsap.to(scrollRef.current, { x: "-50%", duration: 25, repeat: -1, ease: "linear" });
    }
  }, []);

  const handleProfileChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const removeFavorite = async (id, title) => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const { email } = JSON.parse(storedUser);
      await fetch(`https://localhost:7124/api/Favorites/user/${email}/book/${encodeURIComponent(title)}`, { method: "DELETE" }).catch(console.error);
    }
    setFavorites(favorites.filter((fav) => fav.id !== id));
  };

  const books = [
    { title: "Ikigai", img: "https://covers.openlibrary.org/b/id/10523338-L.jpg" },
    { title: "Rich Dad Poor Dad", img: "https://covers.openlibrary.org/b/id/11153256-L.jpg" },
    { title: "Think and Grow Rich", img: "https://covers.openlibrary.org/b/id/10472124-L.jpg" },
    { title: "Harry Potter", img: "https://covers.openlibrary.org/b/id/7888781-L.jpg" },
    { title: "Deep Work", img: "https://covers.openlibrary.org/b/id/10594770-L.jpg" },
    { title: "Psychology of Money", img: "https://covers.openlibrary.org/b/id/12809963-L.jpg" },
    { title: "Zero to One", img: "https://covers.openlibrary.org/b/id/8225631-L.jpg" },
  ];

  const glassStyle = {
    background: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1.5px solid rgba(109,40,217,0.12)",
    boxShadow: "0 4px 24px rgba(109,40,217,0.08)",
  };

  const sidebarItems = [
    { key: "profile", label: "Profile", icon: <FaUser size={15} /> },
    { key: "favorites", label: "Favorites", icon: <FaHeart size={15} /> },
    { key: "orders", label: "My Orders", icon: <FaBoxOpen size={15} /> },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-800 overflow-x-hidden">

      {/* Header banner */}
      <div className="relative bg-gradient-to-r from-violet-700 via-indigo-700 to-violet-800 h-32 md:h-40 overflow-hidden">
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-400/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-14 pb-20 relative">
        <div className="flex flex-col md:flex-row gap-6">

          {/* Sidebar */}
          <div className="w-full md:w-72 flex-shrink-0">
            <div className="rounded-2xl p-5" style={glassStyle}>
              {/* Avatar */}
              <div className="flex flex-col items-center pt-2 pb-6 border-b border-violet-100 dark:border-violet-900/30">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mb-3 shadow-xl"
                  style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)", padding: "3px" }}>
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    className="w-full h-full rounded-full object-cover bg-white"
                  />
                </div>
                <h3 className="font-black text-lg text-slate-900 dark:text-black">{user.name}</h3>
                <p className="text-xs text-slate-800 dark:text-slate-800 text-center max-w-[180px] truncate">{user.email}</p>
              </div>

              {/* Nav items */}
              <div className="mt-4 space-y-1">
                {sidebarItems.map(({ key, label, icon }) => (
                  <button key={key} onClick={() => { setTab(key); setProfileView("details"); }}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                      tab === key
                        ? "text-white shadow-md"
                        : "text-slate-800 dark:text-slate-800 hover:bg-violet-50 dark:hover:bg-violet-900/20"
                    }`}
                    style={tab === key ? { background: "linear-gradient(135deg,#6D28D9,#4F46E5)" } : {}}
                  >
                    {icon} {label}
                  </button>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-violet-100 dark:border-violet-900/30">
                <button onClick={() => navigate("/login")}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-semibold text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition">
                  <FaSignOutAlt size={15} /> Log Out
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">

            {/* Profile Tab */}
            {tab === "profile" && (
              <div className="rounded-2xl p-6 md:p-8" style={glassStyle}>
                <h2 className="text-2xl font-black mb-6 text-slate-900 dark:text-white">My Profile</h2>

                {profileView === "details" && (
                  <div className="space-y-4">
                    {[
                      { label: "Name", value: user.name },
                      { label: "Email", value: user.email },
                      { label: "Phone", value: user.phone || "—" },
                      { label: "Address", value: user.address || "—" },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 p-4 rounded-xl bg-violet-50/60 dark:bg-violet-900/10">
                        <span className="text-xs font-bold uppercase tracking-widest text-violet-500 w-20">{label}</span>
                        <span className="text-slate-800 dark:text-slate-100 font-medium">{value}</span>
                      </div>
                    ))}
                    <div className="flex flex-wrap gap-3 mt-4">
                      <button onClick={() => setProfileView("update")} className="btn-primary px-6 py-2.5 text-sm">
                        Edit Profile
                      </button>
                      <button onClick={() => setProfileView("settings")}
                        className="px-6 py-2.5 rounded-xl font-bold text-sm border-2 border-violet-200 text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition flex items-center gap-2">
                        <Settings size={14} /> Settings
                      </button>
                    </div>
                  </div>
                )}

                {profileView === "update" && (
                  <form className="space-y-4 max-w-md">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">Edit Profile</h3>
                    {[
                      { name: "name", type: "text", placeholder: "Name" },
                      { name: "email", type: "email", placeholder: "Email" },
                      { name: "address", type: "text", placeholder: "Address" },
                    ].map(({ name, type, placeholder }) => (
                      <input key={name} type={type} name={name} value={user[name]} placeholder={placeholder}
                        onChange={handleProfileChange} className="input-field" />
                    ))}
                    <input type="password" name="password" value={user.password} placeholder="New Password"
                      onChange={handleProfileChange} className="input-field" />
                    <div className="flex gap-3">
                      <button type="submit" onClick={(e) => { e.preventDefault(); alert("Profile updated!"); setProfileView("details"); }}
                        className="btn-primary px-6 py-2.5 text-sm">Save Changes</button>
                      <button type="button" onClick={() => setProfileView("details")}
                        className="px-6 py-2.5 rounded-xl font-bold text-sm border-2 border-slate-200 hover:bg-slate-50 transition text-slate-600">
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {profileView === "settings" && (
                  <div className="space-y-4 max-w-md">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-black mb-4">Settings</h3>
                    {[
                      { label: "Enable Notifications", checked: false, onChange: null }
                    ].map(({ label }) => (
                      <label key={label} className="flex items-center justify-between p-4 rounded-xl bg-violet-50/60 dark:bg-violet-900/10 cursor-pointer">
                        <span className="font-medium text-sm text-slate-800 dark:text-slate-800">{label}</span>
                        <input type="checkbox" className="w-4 h-4 accent-violet-600" />
                      </label>
                    ))}
                    <label className="flex items-center justify-between p-4 rounded-xl bg-violet-50/60 dark:bg-violet-900/10 cursor-pointer">
                      <span className="font-medium text-sm text-slate-800 dark:text-slate-800">Dark Mode</span>
                      <input type="checkbox" checked={isDarkMode} onChange={(e) => setIsDarkMode(e.target.checked)} className="w-4 h-4 accent-violet-600" />
                    </label>
                    <button onClick={() => setProfileView("details")}
                      className="btn-primary px-6 py-2.5 text-sm">
                      Save Settings
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Favorites Tab */}
            {tab === "favorites" && (
              <div className="rounded-2xl p-6 md:p-8" style={glassStyle}>
                <h2 className="text-2xl font-black mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                  <FaHeart className="text-red-500" /> Favorites
                </h2>
                {favorites.length === 0 ? (
                  <div className="text-center py-16">
                    <p className="text-5xl mb-3">❤️</p>
                    <p className="text-lg font-bold text-slate-800 dark:text-slate-800">No favourites yet</p>
                    <p className="text-slate-800 text-sm mt-1">Click the ❤️ heart on any book to save it here.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {favorites.map((fav) => (
                      <div key={fav.id} className="flex gap-4 p-4 rounded-xl bg-violet-50/60 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30">
                        {fav.image && (
                          <img src={fav.image} alt={fav.title}
                            className="w-16 h-24 rounded-lg object-cover flex-shrink-0 shadow-sm"
                            onError={(e) => { e.target.style.display = "none"; }} />
                        )}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-slate-800 dark:text-slate-800 text-sm line-clamp-2">{fav.title}</h3>
                          <p className="text-xs text-slate-800 mt-0.5 line-clamp-2">{fav.description}</p>
                          <p className="font-black text-sm mt-1" style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                            ₹ {fav.price}
                          </p>
                          <button onClick={() => removeFavorite(fav.id, fav.title)}
                            className="text-red-500 hover:text-red-600 text-xs font-semibold mt-2 transition">
                            Remove ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Orders Tab */}
            {tab === "orders" && (
              <div className="rounded-2xl p-6 md:p-8" style={glassStyle}>
                <h2 className="text-2xl font-black mb-6 text-slate-900 dark:text-black flex items-center gap-2">
                  <Package size={22} className="text-violet-600" /> Order History
                </h2>
                {orders.length === 0 ? (
                  <div className="text-center py-16">
                    <p className="text-5xl mb-3">📦</p>
                    <p className="text-lg font-bold text-slate-800 dark:text-slate-800">No orders yet</p>
                    <p className="text-slate-800 text-sm mt-1">Your order history will appear here.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm rounded-xl overflow-hidden">
                      <thead>
                        <tr className="text-left" style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}>
                          {["Sr.", "Book", "Price", "Status", "Mode"].map(h => (
                            <th key={h} className="px-4 py-3 text-white font-bold whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order, index) => (
                          <tr key={order.id} className="border-b border-violet-50 dark:border-violet-900/20 hover:bg-violet-50/50 dark:hover:bg-violet-900/10 transition">
                            <td className="px-4 py-3 text-slate-500">{index + 1}</td>
                            <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap">{order.title}</td>
                            <td className="px-4 py-3 font-bold text-violet-600 dark:text-violet-400">₹ {order.price}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap ${
                                order.status === "Order Confirmed" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                                : order.status === "Delivered" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                : order.status === "Order Cancel" ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                                : "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400"
                              }`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-slate-500">{order.mode}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Books Being Delivered carousel */}
        <div className="mt-12 rounded-2xl p-6 md:p-8 overflow-hidden" style={glassStyle}>
          <h2 className="text-xl font-black mb-6 text-slate-900 dark:text-white">🚚 Books Being Delivered</h2>
          <div className="overflow-hidden">
            <div ref={scrollRef} className="flex gap-6 w-max">
              {[...books, ...books].map((book, index) => (
                <div key={index} className="min-w-[130px] flex flex-col items-center">
                  <img src={book.img} className="w-[130px] h-[190px] rounded-xl object-cover shadow-md" alt={book.title} />
                  <p className="text-center mt-2 text-xs text-slate-800 dark:text-slate-800 font-medium w-[130px] line-clamp-2">{book.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;