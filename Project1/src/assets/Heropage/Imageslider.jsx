import React, { useRef } from "react"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"
import { useNavigate } from "react-router-dom"

const Imageslider = ({ books }) => {
    const scrollRef = useRef(null)
    const navigate = useNavigate()

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = direction === "left" ? -current.clientWidth : current.clientWidth;
            current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    }

    return (
        <div className="relative w-full mt-6 px-2 md:px-6 group">

            {/* Left Button */}
            <button
                onClick={() => scroll("left")}
                className="absolute left-0 md:-left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)", color: "white" }}
            >
                <FaChevronLeft size={14} />
            </button>

            {/* Scroll Container */}
            <div
                ref={scrollRef}
                className="flex gap-11 overflow-x-auto snap-x scrollbar-hide p-3 scroll-smooth"
            >
                {books.map((item, i) => (
                    <div
                        key={i}
                        onClick={() => navigate("/bookdetails", { state: item })}
                        className="w-[160px] sm:w-[200px] aspect-[2/3] rounded-2xl cursor-pointer flex-shrink-0 snap-center overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:bg-white/5"
                        style={{
                            background: "rgba(255,255,255,0.7)",
                            backdropFilter: "blur(12px)",
                            border: "1.5px solid rgba(109,40,217,0.12)",
                            boxShadow: "0 2px 12px rgba(109,40,217,0.07)",
                        }}
                    >
                        <img
                            src={item.photo}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            alt={item.title || "Book"}
                        />
                    </div>
                ))}
            </div>

            {/* Right Button */}
            <button
                onClick={() => scroll("right")}
                className="absolute right-0 md:-right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)", color: "white" }}
            >
                <FaChevronRight size={14} />
            </button>

        </div>
    )
}

export default Imageslider
