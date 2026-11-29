import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen, Mail, Lock, User, Phone, MapPin, Eye, EyeOff } from "lucide-react";

const Signup = () => {
  const [Username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phoneno, setnumber] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!Username || !email || !password || !confirmPassword || !phoneno || !address) {
      setError("All fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const userData = { name: Username, email, password, phone: phoneno, address };

    try {
      setLoading(true);

      const response = await fetch(
        "https://localhost:7124/api/Auth/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "Registration failed");
        setLoading(false);
        return;
      }

      alert("Account created successfully 🎉");
      navigate("/Login");
    } catch (err) {
      setError("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full font-sans bg-[#F8FAFC] dark:bg-slate-950 overflow-x-hidden">

      {/* LEFT PANEL */}
      <div className="hidden lg:flex relative w-[38%] shrink-0 bg-gradient-to-br from-violet-700 via-indigo-700 to-violet-900 text-white p-10 items-center justify-center overflow-hidden">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-violet-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-10 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none" />

        {/* Wavy divider */}
        <svg className="absolute right-0 top-0 h-full w-20" viewBox="0 0 80 800" preserveAspectRatio="none">
          <path
            d="M80 0 C60 100, 40 200, 60 400 C80 600, 40 700, 80 800 L80 0Z"
            fill="#F8FAFC"
            className="dark:fill-slate-950"
          />
        </svg>

        <div className="relative z-10 max-w-sm text-center">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur flex items-center justify-center shadow-2xl shadow-violet-900/40">
              <BookOpen size={38} className="text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-black mb-4 leading-tight">Join IBooks Today</h1>
          <p className="text-violet-200 text-lg leading-relaxed">
            "A reader lives a thousand lives before he dies. The man who never reads lives only one."
          </p>
          <div className="mt-10 flex flex-col gap-3">
            {[
              "✓ Access 10,000+ books",
              "✓ Personalized recommendations",
              "✓ Track your reading history",
              "✓ Save favorites & wishlists",
            ].map((item) => (
              <p key={item} className="text-sm text-violet-100 text-left">{item}</p>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-8 md:px-12 py-8">
        <div className="w-full max-w-sm sm:max-w-xl">
          <div className="mb-7">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Create Account</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Fill in your details to get started.</p>
          </div>

          {error && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Username</label>
              <div className="relative">
                <User size={16} className="absolute  top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="Enter your name" value={Username}
                  onChange={(e) => setUsername(e.target.value)} className="input-field pl-10" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="email" placeholder="Enter your email" value={email}
                  onChange={(e) => setEmail(e.target.value)} className="input-field pl-10" />
              </div>
            </div>

            {/* Password row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute  top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type={showPass ? "text" : "password"} placeholder="Password" value={password}
                    onChange={(e) => setPassword(e.target.value)} className="input-field pl-10 pr-10" />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-600 transition">
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Confirm</label>
                <div className="relative">
                  <Lock size={16} className="absolute  top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type={showConfirm ? "text" : "password"} placeholder="Confirm password" value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)} className="input-field pl-10 pr-10" />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-600 transition">
                    {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Phone</label>
              <div className="relative">
                <Phone size={16} className="absolute  top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="tel" placeholder="Enter your phone number" value={phoneno}
                  onChange={(e) => setnumber(e.target.value)} className="input-field pl-10" />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Address</label>
              <div className="relative">
                <MapPin size={16} className="absolute  top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="Enter your address" value={address}
                  onChange={(e) => setAddress(e.target.value)} className="input-field pl-10" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full text-base py-3 mt-2"
            >
              {loading ? "Creating Account…" : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link to="/Login" className="font-bold text-violet-600 hover:text-violet-700 dark:text-violet-400">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;