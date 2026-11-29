import React from "react"
import { useNavigate } from "react-router-dom"
import { ShoppingCart } from "lucide-react"
import { toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const Bookcarddesign = ({ store }) => {
  const navigate = useNavigate()

  const getPriceNumber = (price) => {
    if (typeof price === "number") return price
    if (!price) return 0
    return Number(String(price).replace(/[^0-9.]/g, "")) || 0
  }

  const addToCart = (e, info) => {
    e.stopPropagation()
    if (!info) return

    // Block if out of stock
    if (info.stock_quantity <= 0) {
      toast.error("This book is out of stock!")
      return
    }

    const existingCart = JSON.parse(localStorage.getItem("cart")) || []
    const existingIdx = existingCart.findIndex(
      (item) => item.id === info.id || item.Title === info.Title
    )

    if (existingIdx !== -1) {
      existingCart[existingIdx].quantity += 1
      toast.info("Quantity increased!")
    } else {
      existingCart.push({
        id: info.id || Date.now(),
        Title: info.Title,
        Author: info.Author,
        Discription: info.Discription,
        Price: getPriceNumber(info.Price),
        photo: info.photo,
        quantity: 1,
        stock_quantity: info.stock_quantity,
      })
      toast.success("Added to cart!")
    }

    localStorage.setItem("cart", JSON.stringify(existingCart))
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 w-full gap-4 p-2">
      {store.map((info, index) => {
        const isOutOfStock = info.stock_quantity <= 0
        const isLowStock = info.stock_quantity > 0 && info.stock_quantity <= 5

        return (
          <div
            key={index}
            className="group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2"
            style={{
              background: "rgba(255,255,255,0.7)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1.5px solid rgba(109,40,217,0.12)",
              boxShadow: "0 2px 16px rgba(109,40,217,0.07)",
            }}
            onClick={() => navigate("/BookDetails", { state: info })}
          >
            {/* Book cover */}
            <div className="relative w-full aspect-[2/3] bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-slate-800 dark:to-slate-900 overflow-hidden">
              <img
                className={`absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${isOutOfStock ? "opacity-50 grayscale" : ""}`}
                src={info.photo}
                alt={info.Title}
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-violet-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Out of Stock badge */}
              {isOutOfStock && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-red-600/90 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg tracking-wide">
                    Out of Stock
                  </span>
                </div>
              )}

              {/* Low stock warning */}
              {isLowStock && (
                <div className="absolute top-2 left-2">
                  <span className="bg-amber-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    Only {info.stock_quantity} left!
                  </span>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col flex-1 p-3 gap-1">
              <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-2 leading-tight">
                {info.Title}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                {info.Author}
              </p>
              <p className="text-sm font-black mt-auto pt-1"
                style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {info.Price}
              </p>
            </div>

            {/* Add to Cart button */}
            <button
              onClick={(e) => addToCart(e, info)}
              disabled={isOutOfStock}
              className={`mx-3 mb-3 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-white transition-all duration-300 ${
                isOutOfStock
                  ? "opacity-50 cursor-not-allowed bg-slate-400"
                  : "hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5 active:scale-95"
              }`}
              style={isOutOfStock ? {} : { background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}
            >
              <ShoppingCart size={13} />
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default Bookcarddesign