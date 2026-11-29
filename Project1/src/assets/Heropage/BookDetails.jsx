import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useLocation, useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { ShoppingCart, BookOpen, Package } from "lucide-react";

const BookDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const info = location.state;
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const checkFavorite = async () => {
      const storedUser = localStorage.getItem("user");
      if (!storedUser || !info) return;
      const { email } = JSON.parse(storedUser);
      try {
        const res = await fetch(`https://localhost:44398/api/Favorites/user/${email}`);
        if (res.ok) {
          const data = await res.json();
          setIsFavorite(data.some(fav => fav.bookTitle === info.Title));
        }
      } catch (error) {
        console.error("Error checking favorites:", error);
      }
    };
    checkFavorite();
  }, [info]);

  const getPriceNumber = (price) => {
    if (typeof price === "number") return price;
    if (!price) return 0;
    return Number(String(price).replace(/[^0-9.]/g, "")) || 0;
  };

  const stockQty = info?.stock_quantity ?? 50;
  const isOutOfStock = stockQty <= 0;
  const isLowStock = stockQty > 0 && stockQty <= 5;

  const addToCart = () => {
    if (!info) return;
    if (isOutOfStock) {
      toast.error("This book is out of stock!");
      return;
    }
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItemIndex = existingCart.findIndex(
      (item) => item.id === info.id || item.Title === info.Title
    );
    if (existingItemIndex !== -1) {
      existingCart[existingItemIndex].quantity += 1;
      toast.info("Product quantity increased!");
    } else {
      existingCart.push({
        id: info.id || Date.now(),
        Title: info.Title,
        Author: info.Author,
        Discription: info.Discription,
        Price: getPriceNumber(info.Price),
        photo: info.photo,
        quantity: 1,
        stock_quantity: stockQty,
      });
      toast.success("Added to cart!");
    }
    localStorage.setItem("cart", JSON.stringify(existingCart));
  };

  const toggleFavorite = async () => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      toast.error("Please login to manage favorites!");
      return;
    }
    const { email } = JSON.parse(storedUser);
    if (isFavorite) {
      try {
        const res = await fetch(
          `https://localhost:7124/api/Favorites/user/${email}/book/${encodeURIComponent(info.Title)}`,
          { method: "DELETE" }
        );
        if (res.ok) { setIsFavorite(false); toast.success("Removed from favorites"); }
        else toast.error("Failed to remove favorite.");
      } catch { toast.error("Network Error."); }
    } else {
      try {
        const payload = {
          Email: email,
          BookTitle: info.Title,
          Description: info.Discription || "",
          Price: getPriceNumber(info.Price),
          Image: info.photo || ""
        };
        const res = await fetch("https://localhost:7124/api/Favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok) { setIsFavorite(true); toast.success("Added to favorites ❤️"); }
        else toast.error("Failed to add to favorites.");
      } catch { toast.error("Network Error."); }
    }
  };

  if (!info) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] dark:bg-slate-950">
        <BookOpen size={64} className="text-violet-300 mb-4" />
        <h1 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-2">No book selected</h1>
        <button onClick={() => navigate(-2)} className="btn-primary mt-4">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <>
      <ToastContainer position="top-right" autoClose={1500} />
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 p-4 md:p-10 lg:p-16">

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-violet-600 dark:text-violet-400 hover:text-violet-800 font-semibold mb-8 transition group"
        >
          <IoIosArrowRoundBack size={28} className="group-hover:-translate-x-1 transition-transform" />
          Back to All Books
        </button>

        {/* Card */}
        <div
          className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 rounded-3xl p-6 md:p-10 transition-all duration-500"
          style={{
            background: "rgba(255,255,255,0.8)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1.5px solid rgba(109,40,217,0.15)",
            boxShadow: "0 8px 48px rgba(109,40,217,0.1)",
          }}
        >
          {/* Book Image */}
          <div className="flex justify-center w-full md:w-auto">
            <div className="relative">
              <img
                className={`w-full max-w-[240px] md:w-[240px] h-auto rounded-2xl shadow-2xl shadow-violet-500/20 border border-violet-100 ${isOutOfStock ? "opacity-60 grayscale" : ""}`}
                src={info?.photo}
                alt={info?.Title}
              />
              {/* Out of Stock overlay */}
              {isOutOfStock && (
                <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/30">
                  <span className="bg-red-600 text-white text-sm font-black px-4 py-2 rounded-full shadow-lg">
                    Out of Stock
                  </span>
                </div>
              )}
              {/* Favorite button overlay */}
              <button
                onClick={toggleFavorite}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 dark:bg-slate-800/90 flex items-center justify-center shadow-md hover:scale-110 transition-all duration-200"
              >
                {isFavorite
                  ? <FaHeart size={18} className="text-red-500" />
                  : <FaRegHeart size={18} className="text-slate-800 hover:text-red-400 transition-colors" />
                }
              </button>
            </div>
          </div>

          {/* Book Info */}
          <div className="flex-1 space-y-5">
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white leading-tight">
                {info.Title}
              </h1>
              <p className="text-violet-600 dark:text-violet-400 font-semibold mt-1">by {info.Author}</p>
            </div>

            {info.Discription && (
              <p className="text-slate-600 dark:text-slate-950 text-sm md:text-base leading-relaxed border-l-4 border-violet-300 pl-4">
                {info.Discription}
              </p>
            )}

            {/* Price badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-black text-xl"
              style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}>
              ₹{getPriceNumber(info.Price)}
            </div>

            {/* Stock indicator */}
            <div className="flex items-center gap-2">
              <Package size={16} className={isOutOfStock ? "text-red-500" : isLowStock ? "text-amber-500" : "text-emerald-500"} />
              {isOutOfStock ? (
                <span className="text-sm font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-3 py-1 rounded-full">
                  Out of Stock
                </span>
              ) : isLowStock ? (
                <span className="text-sm font-bold text-amber-600 bg-amber-50 dark:bg-amber-900/20 px-3 py-1 rounded-full">
                  ⚡ Only {stockQty} left — order soon!
                </span>
              ) : (
                <span className="text-sm font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full">
                  ✓ In Stock ({stockQty} available)
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={addToCart}
                disabled={isOutOfStock}
                className={`flex items-center gap-2 text-base px-8 py-3 rounded-2xl font-bold text-white transition-all duration-300 hover:-translate-y-0.5 ${
                  isOutOfStock
                    ? "opacity-50 cursor-not-allowed bg-slate-400"
                    : "btn-primary"
                }`}
              >
                <ShoppingCart size={18} />
                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
              </button>

              <button
                onClick={toggleFavorite}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-base border-2 transition-all duration-300 hover:-translate-y-0.5 ${
                  isFavorite
                    ? "border-red-400 text-red-500 bg-red-50 dark:bg-red-900/20"
                    : "border-slate-200 dark:border-slate-700 text-slate-950 dark:text-slate-800 hover:border-red-300 hover:text-red-400"
                }`}
              >
                {isFavorite ? <FaHeart size={18} /> : <FaRegHeart size={18} />}
                {isFavorite ? "Saved" : "Save"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookDetails;
