import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { BookOpen, Plus, RefreshCw, Package } from "lucide-react";

const ManageBooks = () => {
  const API = "https://localhost:7124/api/Books";

  const [books, setBooks]             = useState([]);
  const [title, setTitle]             = useState("");
  const [author, setAuthor]           = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice]             = useState("");
  const [stockQty, setStockQty]       = useState(50); // default 50
  const [image, setImage]             = useState(null);
  const [editId, setEditId]           = useState(null);

  useEffect(() => { fetchBooks(); }, []);

  const fetchBooks = async () => {
    const res = await axios.get(API);
    setBooks(res.data);
  };

  const addBook = async () => {
    if (!title || !author || !description || !price || !image) {
      alert("Please fill all fields");
      return;
    }
    const formData = new FormData();
    formData.append("image", image);
    await axios.post(
      `${API}?title=${title}&author=${author}&description=${description}&price=${price}&stock_quantity=${stockQty}`,
      formData
    );
    alert("Book added successfully");
    clearForm();
    fetchBooks();
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    await axios.delete(`${API}/${id}`);
    fetchBooks();
  };

  const editBook = (book) => {
    setEditId(book.book_id);
    setTitle(book.title);
    setAuthor(book.author);
    setDescription(book.description);
    setPrice(book.price);
    setStockQty(book.stock_quantity ?? 50);
  };

  const updateBook = async () => {
    await axios.put(
      `${API}/${editId}?title=${title}&author=${author}&description=${description}&price=${price}&stock_quantity=${stockQty}`
    );
    alert("Book updated");
    clearForm();
    fetchBooks();
  };

  const clearForm = () => {
    setTitle(""); setAuthor(""); setDescription(""); setPrice(""); setStockQty(50); setImage(null); setEditId(null);
  };

  const glassStyle = {
    background: "rgba(255,255,255,0.82)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1.5px solid rgba(109,40,217,0.12)",
    boxShadow: "0 4px 32px rgba(109,40,217,0.08)",
  };

  const getStockStyle = (qty) => {
    if (qty <= 0)  return { color: "#DC2626", background: "#FEF2F2", borderColor: "#FCA5A5" };
    if (qty <= 5)  return { color: "#D97706", background: "#FFFBEB", borderColor: "#FCD34D" };
    if (qty <= 15) return { color: "#2563EB", background: "#EFF6FF", borderColor: "#93C5FD" };
    return           { color: "#059669", background: "#ECFDF5", borderColor: "#6EE7B7" };
  };

  return (
    <div className="w-full space-y-8">

      {/* ── Form card ── */}
      <div className="max-w-xl mx-auto rounded-2xl p-6 sm:p-8" style={glassStyle}>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}>
            <BookOpen size={18} className="text-white" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white">
            {editId ? "Edit Book" : "Add New Book"}
          </h2>
        </div>

        <div className="space-y-4">
          <input type="text" placeholder="Book Title" value={title}
            onChange={(e) => setTitle(e.target.value)} className="input-field" />
          <input type="text" placeholder="Author" value={author}
            onChange={(e) => setAuthor(e.target.value)} className="input-field" />
          <textarea placeholder="Description" value={description} rows={3}
            onChange={(e) => setDescription(e.target.value)} className="input-field resize-none" />
          <input type="number" placeholder="Price (₹)" value={price}
            onChange={(e) => setPrice(e.target.value)} className="input-field" />

          {/* Stock Quantity field */}
          <div className="relative">
            <Package size={16} className="absolute  top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="number"
              min="0"
              placeholder="Stock Quantity "
              value={stockQty}
              onChange={(e) => setStockQty(Number(e.target.value))}
              className="input-field pl-10"
            />
          </div>

          <input type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100 cursor-pointer" />

          <div className="flex gap-3">
            {editId ? (
              <>
                <button onClick={updateBook} className="btn-primary flex-1 py-3 flex items-center justify-center gap-2">
                  <RefreshCw size={15} /> Update Book
                </button>
                <button onClick={clearForm}
                  className="px-5 py-3 rounded-2xl font-bold text-sm border-2 border-slate-200 text-slate-600 hover:bg-slate-50 transition">
                  Cancel
                </button>
              </>
            ) : (
              <button onClick={addBook} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                <Plus size={15} /> Add Book
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Book list ── */}
      <div className="rounded-2xl overflow-hidden" style={glassStyle}>
        <div className="flex items-center gap-3 p-5 border-b border-violet-50 dark:border-violet-900/20">
          <h3 className="text-xl font-black text-slate-800 dark:text-white">Book List</h3>
          <span className="ml-auto text-xs font-bold px-3 py-1 rounded-full text-white"
            style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}>
            {books.length} books
          </span>
        </div>

        <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
          <table className="w-full text-sm whitespace-nowrap">
            <thead className="sticky top-0 z-10">
              <tr style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}>
                {["Title", "Author", "Price", "Stock", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-black font-bold text-xs uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {books.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-slate-800">
                    <p className="text-4xl mb-2">📚</p>
                    <p className="font-semibold">No books yet</p>
                  </td>
                </tr>
              ) : (
                books.map((book) => {
                  const qty = book.stock_quantity ?? 50;
                  const stockStyle = getStockStyle(qty);
                  return (
                    <tr key={book.book_id}
                      className="border-b border-violet-50 dark:border-violet-900/20 hover:bg-violet-50/50 dark:hover:bg-violet-900/10 transition-colors">
                      <td className="px-4 py-3 font-semibold text-slate-800 dark:text-slate-800 max-w-[180px] truncate">{book.title}</td>
                      <td className="px-4 py-3 text-slate-800 dark:text-slate-800 max-w-[140px] truncate">{book.author}</td>
                      <td className="px-4 py-3 font-black text-violet-600 dark:text-violet-400">₹{book.price}</td>
                      <td className="px-4 py-3">
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
                          style={stockStyle}
                        >
                          <Package size={11} />
                          {qty <= 0 ? "Out of Stock" : `${qty} units`}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button onClick={() => editBook(book)} title="Edit"
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-amber-600 bg-amber-50 hover:bg-amber-100 transition">
                            <FiEdit size={14} />
                          </button>
                          <button onClick={() => deleteBook(book.book_id)} title="Delete"
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-red-500 bg-red-50 hover:bg-red-100 transition">
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageBooks;
