import React, { useState, useEffect } from 'react'
import axios from "axios"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import Bookcarddesigns from './Bookcarddesigns'
import Footer from './Footer'
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react'

const Allbooks = () => {
  const API = "https://localhost:7124/api/Books"

  const [Books, setBooks] = useState([])
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [sort, setSort] = useState("none")

  useEffect(() => {
    const fetchBooks = async () => {
      const res = await axios.get(API)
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

  const categories = [
    "All",
    ...new Set(Books.map(b => b.Title.includes("–") ? b.Title.split("–")[1].trim() : "Others"))
  ]

  let filteredBooks = Books.filter(book => {
    const searchMatch =
      book.Title.toLowerCase().includes(search.toLowerCase()) ||
      book.Author.toLowerCase().includes(search.toLowerCase())
    const categoryMatch = category === "All" ? true : book.Title.includes(category)
    return searchMatch && categoryMatch
  })

  if (sort !== "none") {
    filteredBooks = [...filteredBooks].sort((a, b) => {
      const priceA = Number(a.Price.replace("₹", "").trim())
      const priceB = Number(b.Price.replace("₹", "").trim())
      return sort === "low" ? priceA - priceB : priceB - priceA
    })
  }

  return (
    <>
      <ToastContainer position="top-right" autoClose={1500} />
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 w-full box-border">

        {/* Header */}
        <div className="relative bg-gradient-to-r from-violet-700 via-indigo-700 to-violet-800 py-14 px-6 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-indigo-400/10 rounded-full blur-2xl" />
          </div>
          <div className="relative max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-black text-white mb-3">
              Explore All Books
            </h1>
            <p className="text-violet-200 text-base md:text-lg">
              Discover your next favourite read from our curated collection
            </p>
          </div>
        </div>

        {/* Search + Filter Bar */}
        <div className="max-w-6xl mx-auto px-4 -mt-6 relative z-10">
          <div
            className="flex flex-col md:flex-row gap-3 p-4 rounded-2xl shadow-xl shadow-violet-500/10"
            style={{
              background: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1.5px solid rgba(109,40,217,0.12)",
            }}
          >
            {/* Search */}
            <div className="relative flex-1">
              <Search size={16} className="absolute  top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by title or author…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field pl-10"
              />
            </div>

            {/* Category */}
            {/* <div className="relative">
              <SlidersHorizontal size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="input-field pl-10 pr-8 appearance-none cursor-pointer min-w-[150px]"
              >
                {categories.map((cat, i) => (
                  <option key={i} value={cat}>{cat}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div> */}

            {/* Sort */}
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="input-field pr-8 appearance-none cursor-pointer min-w-[150px]"
              >
                <option value="none">💰 Sort by Price</option>
                <option value="low">Price: Low → High</option>
                <option value="high">Price: High → Low</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="max-w-6xl mx-auto px-4 mt-6 mb-2">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            {filteredBooks.length} {filteredBooks.length === 1 ? "book" : "books"} found
          </p>
        </div>

        {/* Book Cards */}
        <div className="max-w-6xl mx-auto px-4 pb-12">
          {filteredBooks.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-6xl mb-4">📚</p>
              <p className="text-xl font-bold text-slate-700 dark:text-slate-300">No books found</p>
              <p className="text-slate-500 dark:text-slate-400 mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            <Bookcarddesigns store={filteredBooks} />
          )}
        </div>

        <Footer />
      </div>
    </>
  )
}

export default Allbooks
