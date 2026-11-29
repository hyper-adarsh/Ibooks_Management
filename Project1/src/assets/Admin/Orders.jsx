import React, { useState } from "react";
import { Package } from "lucide-react";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  React.useEffect(() => {
    fetch("https://localhost:7124/api/Orders")
      .then((res) => res.json())
      .then((data) => {
        setOrders(
          data.map((o) => ({
            id: o.orderId,
            user: o.email,
            book: o.bookTitle,
            price: o.price,
            status: o.status,
          }))
        );
      })
      .catch(console.error);
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      await fetch(`https://localhost:7124/api/Orders/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ Status: newStatus }),
      });
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const statusColor = (s) => {
    if (s === "Order Confirmed") return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
    if (s === "Delivered")       return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
    if (s === "Order Cancel")    return "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400";
    if (s === "Order Shipped")   return "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400";
    return "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400";
  };

  const glassStyle = {
    background: "rgba(255,255,255,0.82)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1.5px solid rgba(109,40,217,0.12)",
    boxShadow: "0 4px 32px rgba(109,40,217,0.08)",
  };

  return (
    <div className="w-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}>
          <Package size={18} className="text-white" />
        </div>
        <h2 className="text-2xl font-black text-slate-800 dark:text-white">All Orders</h2>
        <span className="ml-auto text-xs font-bold px-3 py-1 rounded-full text-white"
          style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}>
          {orders.length} orders
        </span>
      </div>

      <div className="rounded-2xl overflow-hidden" style={glassStyle}>
        <div className="overflow-x-auto max-h-[520px] overflow-y-auto">
          <table className="w-full text-sm whitespace-nowrap">
            <thead className="sticky top-0 z-10">
              <tr style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}>
                {["Order ID", "User", "Book", "Price", "Status"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-black font-bold text-xs uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-16 text-slate-800">
                    <p className="text-4xl mb-2">📦</p>
                    <p className="font-semibold">No orders yet</p>
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-violet-50 dark:border-violet-900/20 hover:bg-violet-50/50 dark:hover:bg-violet-900/10 transition-colors"
                  >
                    <td className="px-4 py-3 text-slate-800 font-mono text-xs">#{order.id}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-800 text-xs max-w-[150px] truncate">{order.user}</td>
                    <td className="px-4 py-3 text-slate-800 dark:text-slate-800 font-semibold max-w-[200px] truncate">{order.book}</td>
                    <td className="px-4 py-3 font-black text-violet-600 dark:text-violet-400">₹{order.price}</td>
                    <td className="px-4 py-3">
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        className={`text-xs font-bold px-2 py-1.5 rounded-lg border-none outline-none cursor-pointer transition-all ${statusColor(order.status)}`}
                        style={{ background: undefined }}
                      >
                        {["Order Confirmed", "Order Cancel", "Order Shipped", "Out for Delivery", "Delivered"].map((s) => (
                          <option key={s} value={s} className="bg-white text-slate-800">{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
