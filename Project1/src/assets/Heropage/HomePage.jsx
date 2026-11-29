import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios"
import NextArrow from './Imageslider.jsx'
import {images} from'./Images.jsx'
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import Footer from "./Footer";


gsap.registerPlugin(ScrollTrigger)
 
const Home = ({ data }) => {
  const scrolllRef = useRef(null)
  const footerRef = useRef(null)
  const navigate = useNavigate()
 
  const [books, setBooks] = useState([])
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideRef = useRef(null);
  const textRef = useRef(null);

  const heroSlides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000&auto=format&fit=crop",
      title: "Discover Your Next Great Read",
      subtitle: "Uncover captivating stories, enriching knowledge, and endless inspiration in our curated collection of books."
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=2000&auto=format&fit=crop",
      title: "Expand Your Horizon",
      subtitle: "Dive into a new world of imagination, learning, and endless possibilities."
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=2000&auto=format&fit=crop",
      title: "Find Your Spark",
      subtitle: "Every book is a new adventure waiting to be explored by you."
    }
  ];
  
  const auther=[
    {
        "photo":"A12.jpeg",
        "author":"George Orwell",
    },
    {
        "photo":"A2.jpeg",
        "author":"J.D.Salinger",
    },
    {
        "photo":"A3.jpeg",
        "author":"James Clear",
    },
    {
        "photo":"A4.jpeg",
        "author":"Napoleon Hill",
    },
    {
        "photo":"A5.jpeg",
        "author":"D.V.Gundappa",
    },
    {
        "photo":"A6.jpeg",
        "author":"Kuvempu",
    },
    {
        "photo":"A7.jpeg",
        "author":"Girish Karnad",
    },
    {
        "photo":"A8.jpeg",
        "author":"William Shakespeare",
    },
    {
        "photo":"A9.jpeg",
        "author":"Dennis Ritchie",
    },
    {
        "photo":"A10.jpeg",
        "author":"Eric Matthes",
    },
 
]
 
 
  
  useEffect(() => {
    const fetchBooks = async () => {
      const res = await axios.get("https://localhost:7124/api/Books")
 
      const formatted = res.data.map(book => ({
        id: book.book_id,
        Title: book.title,
        Author: book.author,
        Discription: book.description,
        Price: `₹ ${book.price}`,
        photo: book.image
          ? `data:image/jpeg;base64,${book.image}`
          : "/no-image.png",
        stock_quantity: book.stock_quantity ?? 50,
      }))
 
      setBooks(formatted)
    }
 
    fetchBooks()
  }, [])
 

  const fictionBooks = books.slice(0, 10)
  const nonFictionBooks = books.slice(10, 20)
  const kannadaBooks = books.slice(20, 30)
  const dramaBooks = books.slice(30, 40)
  const programmingBooks = books.slice(40, 50)
 
  
  useEffect(() => {
    const ell = scrolllRef.current
    if (!ell) return
    ell.innerHTML += ell.innerHTML
    gsap.to(ell, {
      scrollLeft: ell.scrollWidth / 2,
      duration: 70,
      ease: "none",
      repeat: -1,
      modifiers: {
        scrollLeft: (value) =>
          (parseFloat(value) % (ell.scrollWidth / 2))
      }
    })
  }, [])
 
  useEffect(() => {
    gsap.fromTo(footerRef.current,
      { y: 200, opacity: 1 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scrolllRef.current,
          start: "bottom 60%",
        }
      }
    )
    
    // Slide animation
    const slideInterval = setInterval(() => {
      gsap.to(textRef.current, { opacity: 0, y: -20, duration: 0.5 });
      gsap.to(slideRef.current, { opacity: 0, duration: 0.5, onComplete: () => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        gsap.fromTo(slideRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 });
        gsap.fromTo(textRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.2 });
      }});
    }, 5000);
    
    // Categories animation
    gsap.fromTo(".category-card", 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, y: 0, 
        duration: 0.8, 
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".category-container",
          start: "top 80%",
        }
      }
    );

    // Book sections animation
    gsap.fromTo(".book-section",
      { opacity: 0, x: -50 },
      {
        opacity: 1, x: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".book-sections-container",
          start: "top 75%",
        }
      }
    );

    return () => clearInterval(slideInterval);
  }, [])
 
  return (
<div className="w-full overflow-x-hidden min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100">
    <div className="w-full relative overflow-hidden h-[80vh] md:h-screen">
      <div 
        ref={slideRef}
        className="absolute inset-0 bg-cover bg-center transition-all duration-700" 
        style={{ backgroundImage: `url(${heroSlides[currentSlide].image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950/70 via-indigo-900/50 to-slate-900/60"></div>
        <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-4 md:px-10 mt-16 md:mt-0">
          <div ref={textRef} className="max-w-4xl mx-auto w-full px-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight drop-shadow-xl mb-4 sm:mb-6">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-base sm:text-lg md:text-2xl text-violet-100 max-w-2xl mx-auto drop-shadow-lg mb-8 px-2 sm:px-4 leading-relaxed">
               {heroSlides[currentSlide].subtitle}
            </p>
            <button
              onClick={() => navigate("/allbooks")}
              className="btn-primary px-8 sm:px-12 py-3 sm:py-4 text-lg sm:text-xl"
            >
              Explore Books
            </button>
          </div>
        </div>
      </div>
      
      {/* Slide Indicators */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
         {heroSlides.map((_, idx) => (
             <div 
               key={idx} 
               onClick={() => {
                 gsap.to(textRef.current, { opacity: 0, y: -20, duration: 0.3 });
                 gsap.to(slideRef.current, { opacity: 0, duration: 0.3, onComplete: () => {
                   setCurrentSlide(idx);
                   gsap.fromTo(slideRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
                   gsap.fromTo(textRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3, delay: 0.1 });
                 }});
               }}
               className={`w-3 h-3 md:w-4 md:h-4 rounded-full cursor-pointer transition-all duration-300 ${
                 currentSlide === idx ? "bg-violet-500 scale-125 shadow-lg shadow-violet-500/50" : "bg-white/50 hover:bg-white"
               }`} 
             />
         ))}
      </div>
    </div>
 
 <div className='w-full overflow-x-auto py-12 px-4 scrollbar-hide category-container'>
        <div className='max-w-7xl mx-auto'>
          <h2 className='font-black text-2xl md:text-3xl mb-8 md:px-6 text-slate-900 dark:text-white flex items-center gap-2'>
            <span className="inline-block w-1 h-7 rounded-full bg-gradient-to-b from-violet-600 to-indigo-600"></span>
            Popular Categories
          </h2>
          <div className='flex gap-5 md:gap-8 pb-4 min-w-max md:px-6'>
            {
              images.map((i, index) => (
                <div key={index} className='category-card flex flex-col items-center gap-3 group cursor-pointer'>
                  <div className='w-[110px] h-[120px] sm:w-[140px] sm:h-[150px] overflow-hidden rounded-2xl shadow-md group-hover:shadow-violet-500/30 group-hover:scale-105 group-hover:ring-4 group-hover:ring-violet-400/40 transition-all duration-300'>
                    <img src={i} alt="category" className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500' />
                  </div>
                  <h3 className='text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300 text-center group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors'>
                    {['Art', 'Science', 'Thriller', 'Drama', 'Children', 'Crime', 'History'][index] || 'Other'}
                  </h3>
                </div>
              ))
            }
          </div>
        </div>
      </div>
      
 
      <div className="w-full py-12 space-y-14 book-sections-container max-w-7xl mx-auto px-2">
        {[
          { label: "Fiction Books", books: fictionBooks, color: "from-violet-600 to-indigo-600" },
          { label: "Non-Fiction Books", books: nonFictionBooks, color: "from-indigo-600 to-sky-500" },
          { label: "Kannada Books", books: kannadaBooks, color: "from-rose-500 to-pink-500" },
          { label: "Drama Books", books: dramaBooks, color: "from-amber-500 to-orange-500" },
          { label: "Programming Books", books: programmingBooks, color: "from-emerald-500 to-teal-500" },
        ].map(({ label, books, color }) => (
          <div key={label} className="w-full book-section">
            <h2 className={`text-2xl md:text-3xl font-black px-4 md:px-6 mb-2 flex items-center gap-3 bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
              <span className={`w-1.5 h-8 rounded-full bg-gradient-to-b ${color} flex-shrink-0`} style={{backgroundImage: `linear-gradient(to bottom, var(--tw-gradient-stops))`}}></span>
              {label}
            </h2>
            <NextArrow books={books} />
          </div>
        ))}
      </div>
<div className="py-16 px-4 bg-gradient-to-r from-violet-700 via-indigo-700 to-violet-800 overflow-hidden relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-black text-center text-white mb-10">
            Famous Authors
          </h2>
          <div
            ref={scrolllRef}
            className="flex gap-8 overflow-x-hidden items-center"
          >
            {auther.map((el, index) => (
              <div key={index} className="flex flex-col items-center min-w-[140px]">
                <img src={el.photo} className="w-[120px] h-[120px] md:w-[140px] md:h-[140px] rounded-full object-cover border-4 border-white/30 shadow-xl" />
                <p className="mt-3 text-sm text-violet-100 font-semibold text-center">{el.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    <Footer/>
    </div>
    
  )
}
 
export default Home