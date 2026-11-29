import React from "react";
import { FaUserAlt, FaEnvelope, FaUserShield } from "react-icons/fa";
import { Shield } from "lucide-react";

const AdminProfile = () => {
  const admin = {
    name: "Adarsha T",
    email: "adarsh7676t@gmail.com",
    role: "Admin",
  };

  const glassStyle = {
    background: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1.5px solid rgba(109,40,217,0.13)",
    boxShadow: "0 4px 32px rgba(109,40,217,0.08)",
  };

  return (
    <div className="flex justify-center items-start pt-4 min-h-[80vh]">
      <div className="w-full max-w-md rounded-3xl p-8" style={glassStyle}>

        {/* Avatar */}
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-black text-4xl font-black shadow-xl mb-4"
            style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}
          >
            {admin.name.charAt(0)}
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-black">{admin.name}</h2>
          <span className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: "linear-gradient(135deg,#6D28D9,#4F46E5)" }}>
            <Shield size={12} />
            {admin.role}
          </span>
        </div>

        {/* Details */}
        <div className="space-y-3">
          {[
            { icon: <FaUserAlt className="text-violet-500" size={14} />, label: "Name", value: admin.name },
            { icon: <FaEnvelope className="text-violet-500" size={14} />, label: "Email", value: admin.email },
            { icon: <FaUserShield className="text-violet-500" size={14} />, label: "Role", value: admin.role, highlight: true },
          ].map(({ icon, label, value, highlight }) => (
            <div key={label}
              className="flex items-center justify-between p-4 rounded-xl bg-violet-50/70 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30">
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-800">
                {icon} {label}
              </span>
              <span className={`text-sm font-bold ${highlight ? "text-violet-600 dark:text-violet-400" : "text-slate-800 dark:text-slate-800"}`}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
