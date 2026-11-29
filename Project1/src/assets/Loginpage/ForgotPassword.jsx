
import React, { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword()
 {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setMessage("Please enter your email.");
      return;
    }
    
    setMessage("Password reset link sent to your email ✅");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#fffbeb] dark:bg-[#451a03]">
      <div className="w-full max-w-md bg-white dark:bg-[#78350f] rounded-2xl shadow-sm hover:shadow-md transition-shadow p-8 border border-amber-200 dark:border-amber-900">
        <h2 className="text-2xl font-bold text-center text-gray-950 dark:text-gray-100">
          Forgot Password
        </h2>

        {message && <p className="mt-3 text-center text-amber-500">{message}</p>}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-gray-600 dark:text-slate-400">Email</label>
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-4 py-2 border border-amber-200 dark:border-amber-700 rounded-lg bg-white dark:bg-[#78350f] dark:text-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-amber-500 text-white text-white py-2 rounded-lg hover:bg-amber-700 shadow hover:shadow-md transition"
          >
            Reset Password
          </button>
        </form>

        <p className="mt-4 text-sm text-center text-gray-600 dark:text-slate-400">
          Back to{" "}
          <Link to="/Login" className="text-amber-600 dark:text-amber-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
