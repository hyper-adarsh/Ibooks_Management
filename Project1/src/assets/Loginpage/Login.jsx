import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { BookOpen, Mail, Lock, Eye, EyeOff } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://localhost:7124/api/Auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "Login failed");
        setLoading(false);
        return;
      }

      if (result.token) localStorage.setItem("token", result.token);
      if (result.user) localStorage.setItem("user", JSON.stringify(result.user));

      const role = result.role || result?.user?.role;

      if (role === "ADMIN") {
        alert("Admin Login successful 🎉");
        navigate("/Admin");
      } else {
        alert("User Login successful 🎉");
        navigate("/Home");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full font-sans bg-[#F8FAFC] dark:bg-slate-950 overflow-x-hidden">

      <div className="hidden lg:flex relative w-[42%] shrink-0
                      bg-gradient-to-br from-violet-700 via-indigo-700 to-violet-900 text-white p-12 items-center justify-center overflow-hidden">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-violet-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-10 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none" />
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
          <h1 className="text-4xl font-black mb-4 leading-tight">Welcome to IBooks</h1>
          <p className="text-violet-200 text-lg leading-relaxed">
            "Books open your mind, broaden your imagination, and strengthen your character."
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {["10K+\nBooks","5K+\nReaders","4.9★\nRating"].map((stat) => (
              <div key={stat} className="bg-white/10 backdrop-blur rounded-2xl p-4">
                {stat.split("\n").map((line, i) => (
                  <p key={i} className={i === 0 ? "text-xl font-black" : "text-xs text-violet-200 mt-0.5"}>{line}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

    
      <div className="flex-1 flex items-center justify-center px-4 sm:px-8 md:px-14 py-12">

        <div className="w-full max-w-sm sm:max-w-md">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Sign In</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back! Please enter your details.</p>
          </div>

          {error && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
         
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute  top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                />
              </div>
            </div>

        
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute  top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-10"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-600 transition">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm font-semibold text-violet-600 hover:text-violet-700 dark:text-violet-400">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full text-base py-3"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Don't have an account?{" "}
            <Link to="/singup" className="font-bold text-violet-600 hover:text-violet-700 dark:text-violet-400">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;