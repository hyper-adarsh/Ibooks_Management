import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Trash2, CreditCard, X, Plus, Minus, CheckCircle } from "lucide-react";

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  const updateLocalStorage = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const getPriceNumber = (price) => {
    if (typeof price === "number") return price;
    if (!price) return 0;
    return Number(String(price).replace(/[^0-9.]/g, "")) || 0;
  };

  const increaseQuantity = (id) => {
    updateLocalStorage(cartItems.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
    toast.success("Quantity increased!");
  };

  const decreaseQuantity = (id) => {
    updateLocalStorage(cartItems.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 } : item
    ));
    toast.info("Quantity decreased!");
  };

  const removeItem = (id) => {
    updateLocalStorage(cartItems.filter((item) => item.id !== id));
    toast.error("Item removed!");
  };

  const clearCart = () => { updateLocalStorage([]); toast.warn("Cart cleared!"); };

  const subtotal = cartItems.reduce((acc, item) => acc + getPriceNumber(item.Price) * item.quantity, 0);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleCheckoutClick = () => {
    if (cartItems.length === 0) { toast.warn("Your cart is empty!"); return; }
    const storedUser = localStorage.getItem("user");
    if (!storedUser) { toast.error("Please login to place an order!"); return; }
    setShowPaymentModal(true);
  };

  const processPayment = () => {
    setIsProcessing(true);
    setTimeout(async () => {
      setIsProcessing(false);
      setShowPaymentModal(false);
      toast.success("Payment Successful!");
      await placeOrder();
    }, 2000);
  };

  const placeOrder = async () => {
    if (cartItems.length === 0) { toast.warn("Your cart is empty!"); return; }
    const storedUser = localStorage.getItem("user");
    if (!storedUser) { toast.error("Please login to place an order!"); return; }
    const { email } = JSON.parse(storedUser);

    try {
      // Process each cart item: try stock-aware endpoint first, fall back to legacy
      const results = [];
      for (const item of cartItems) {
        let success = false;

        // Try the stock-aware endpoint first for real book IDs
        if (item.id && typeof item.id === "number" && item.id < 1000000) {
          try {
            const stockPayload = {
              BookId: item.id,
              UserEmail: email,
              Quantity: item.quantity,
            };
            const stockRes = await fetch("https://localhost:7124/api/Orders/orderBook", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(stockPayload),
            });
            if (stockRes.ok) {
              success = true;
            }
          } catch (e) {
            // Stock endpoint failed, will fall back to legacy
            console.warn("Stock-aware order failed, falling back to legacy:", e);
          }
        }

        // Fall back to the legacy endpoint if stock-aware didn't succeed
        if (!success) {
          const legacyPayload = {
            Email: email,
            BookTitle: item.quantity > 1 ? `${item.Title} (x${item.quantity})` : item.Title,
            Price: getPriceNumber(item.Price) * item.quantity,
            BookId: item.id || null,
            Quantity: item.quantity,
          };
          const legacyRes = await fetch("https://localhost:7124/api/Orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(legacyPayload),
          });
          success = legacyRes.ok;
        }

        results.push(success);
      }

      if (results.every(Boolean)) {
        localStorage.setItem("cart", JSON.stringify([]));
        setOrderSuccess(true);
      } else {
        toast.error("Some items could not be ordered. Please try again.");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      toast.error("Failed to place order. Please try again.");
    }
  };

  // Show success screen after order is placed
  if (orderSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] dark:bg-slate-950 px-4">
        <ToastContainer position="top-right" autoClose={3000} />
        <div
          className="flex flex-col items-center p-10 rounded-3xl max-w-md w-full text-center"
          style={{
            background: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(20px)",
            border: "1.5px solid rgba(109,40,217,0.15)",
            boxShadow: "0 8px 48px rgba(109,40,217,0.15)",
          }}
        >
          <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
            style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)" }}>
            <CheckCircle size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-slate-800 dark:text-white mb-2">Order Placed!</h1>
          <p className="text-lg text-green-600 font-bold mb-1">✅ Payment Successful</p>
          <p className="text-slate-500 dark:text-slate-400 mb-6">Your order has been confirmed and is being processed.</p>
          <div className="flex gap-3 w-full">
            <button onClick={() => navigate("/Home")} className="flex-1 btn-primary py-3">
              Go Home
            </button>
            <button onClick={() => navigate("/allbooks")} 
              className="flex-1 py-3 rounded-2xl font-bold text-violet-600 border-2 border-violet-200 hover:bg-violet-50 transition">
              Shop More
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] dark:bg-slate-950 px-4">
        <ToastContainer position="top-right" autoClose={3000} />
        <img src="/cartimage.png" className="w-full max-w-[480px] h-auto object-contain opacity-80" alt="empty cart" />
        <h1 className="text-3xl font-black text-slate-700 dark:text-slate-300 mt-4">Your Cart is Empty</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 mb-6">Looks like you haven't added anything yet.</p>
        <button onClick={() => navigate("/allbooks")} className="btn-primary">
          Explore Books
        </button>
      </div>
    );
  }

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 p-4 md:p-8 lg:p-10">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-violet-600 dark:text-violet-400 hover:text-violet-800 font-semibold transition group"
          >
            <IoIosArrowRoundBack size={26} className="group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <ShoppingCart className="text-violet-600" size={32} />
            My Cart
            <span className="ml-2 text-lg font-bold px-3 py-0.5 rounded-full text-white"
              style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}>
              {totalItems}
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              const price = getPriceNumber(item.Price);
              const total = price * item.quantity;

              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row gap-5 p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "rgba(255,255,255,0.8)",
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    border: "1.5px solid rgba(109,40,217,0.1)",
                    boxShadow: "0 2px 20px rgba(109,40,217,0.06)",
                  }}
                >
                  <img
                    src={item.photo} alt={item.Title}
                    className="w-full sm:w-24 h-auto sm:h-32 object-cover rounded-xl border border-violet-100 shadow-sm"
                  />
                  <div className="flex-1">
                    <h2 className="text-lg font-black text-slate-900 dark:text-white">{item.Title}</h2>
                    <p className="text-sm text-slate-800 dark:text-slate-800 mt-0.5">by {item.Author}</p>
                    <p className="text-sm text-slate-800 dark:text-slate-800 mt-1 line-clamp-2">{item.Discription}</p>

                    <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                      {/* Quantity controls */}
                      <div className="flex items-center gap-2">
                        <button onClick={() => decreaseQuantity(item.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-violet-600 hover:bg-violet-100 dark:hover:bg-violet-900/30 transition border border-violet-200 dark:border-violet-700">
                          <Minus size={14} />
                        </button>
                        <span className="text-base font-black w-6 text-center text-slate-800 dark:text-white">{item.quantity}</span>
                        <button onClick={() => increaseQuantity(item.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-violet-600 hover:bg-violet-100 dark:hover:bg-violet-900/30 transition border border-violet-200 dark:border-violet-700">
                          <Plus size={14} />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-black text-lg"
                          style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                          ₹{total}
                        </span>
                        <button onClick={() => removeItem(item.id)}
                          className="p-2 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary card */}
          <div className="h-fit sticky top-6">
            <div
              className="rounded-2xl p-6 space-y-5"
              style={{
                background: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1.5px solid rgba(109,40,217,0.12)",
                boxShadow: "0 8px 40px rgba(109,40,217,0.1)",
              }}
            >
              <h2 className="text-xl font-black text-slate-900 dark:text-white">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-slate-800 dark:text-slate-800">
                  <span>Total Items</span>
                  <span className="font-bold">{totalItems}</span>
                </div>
                <div className="flex justify-between text-slate-800 dark:text-slate-800">
                  <span>Subtotal</span>
                  <span className="font-black text-base"
                    style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    ₹{subtotal}
                  </span>
                </div>
                <div className="flex justify-between text-green-600 dark:text-green-400 text-xs">
                  <span>Shipping</span>
                  <span className="font-bold">FREE</span>
                </div>
                <div className="border-t border-violet-100 dark:border-violet-900 pt-3 flex justify-between font-black text-lg text-slate-900 dark:text-white">
                  <span>Total</span>
                  <span>₹{subtotal}</span>
                </div>
              </div>

              <button onClick={handleCheckoutClick} className="btn-primary w-full text-base py-3 flex items-center justify-center gap-2">
                <CreditCard size={18} />
                Checkout
              </button>

              <button onClick={clearCart}
                className="w-full py-3 rounded-2xl font-bold text-sm text-red-500 border-2 border-red-200 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200">
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div
            className="w-full max-w-md rounded-3xl p-8 relative"
            style={{
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(24px)",
              border: "1.5px solid rgba(109,40,217,0.15)",
              boxShadow: "0 24px 64px rgba(109,40,217,0.25)",
            }}
          >
            <button onClick={() => setShowPaymentModal(false)}
              className="absolute top-4 right-4 p-2 rounded-xl hover:bg-violet-50 text-slate-400 hover:text-slate-600 transition">
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}>
                <CreditCard size={18} className="text-white" />
              </div>
              <h2 className="text-2xl font-black text-slate-900">Secure Payment</h2>
            </div>

            <div className="space-y-3">
              <input type="text" placeholder="Cardholder Name"
                className="input-field" />
              <input type="text" placeholder="Card Number" maxLength="16"
                className="input-field" />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="MM/YY" className="input-field" />
                <input type="text" placeholder="CVV" maxLength="3" className="input-field" />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowPaymentModal(false)} disabled={isProcessing}
                className="flex-1 py-3 rounded-2xl font-bold text-slate-600 border-2 border-slate-200 hover:bg-slate-50 transition">
                Cancel
              </button>
              <button onClick={processPayment} disabled={isProcessing}
                className="flex-1 btn-primary py-3">
                {isProcessing ? "Processing…" : `Pay ₹${subtotal}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
