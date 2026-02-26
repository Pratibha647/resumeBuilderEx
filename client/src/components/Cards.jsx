import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { Clock, Edit, Trash2, Check } from "lucide-react";

// Profile Info Card (Used in Navbar)
export const ProfileInfoCard = () => {
  const navigate = useNavigate();
  const { user, clearUser } = useContext(UserContext);

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/");
  };

  const handleLogin = () => {
    navigate("/");
  };

  return (
    <div className="flex items-center gap-4">
      {user ? (
        <>
          <div className="text-sm font-medium text-slate-700">
            Hi, {user.name || "User"}
          </div>
          <button
            className="px-5 py-2 border border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-full transition-all"
            onClick={handleLogout}
          >
            Logout
          </button>
        </>
      ) : (
        <button
          className="px-5 py-2 border border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-full transition-all"
          onClick={handleLogin}
        >
          Login
        </button>
      )}
    </div>
  );
};

// Resume Summary Card — glassmorphism + dynamic transitions
export const ResumeSummaryCard = ({
  title = "Untitled Resume",
  createdAt = null,
  updatedAt = null,
  onSelect,
  onDelete,
  completion = 85,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    : "—";

  const completionColor =
    completion >= 80
      ? "from-emerald-400 to-teal-500"
      : completion >= 50
        ? "from-amber-400 to-orange-500"
        : "from-rose-400 to-pink-500";

  return (
    <div
      className={`group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer
        transition-all duration-500 ease-out
        border border-white/60
        bg-white/60 backdrop-blur-md
        shadow-[0_4px_24px_-4px_rgba(0,0,0,0.08)]
        hover:shadow-[0_16px_48px_-8px_rgba(99,102,241,0.22)]
        hover:-translate-y-1.5 hover:scale-[1.02]
        hover:border-indigo-200/80
        hover:bg-white/80`}
      style={{ minHeight: 280 }}
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background glow on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-violet-50/60 via-indigo-50/40 to-sky-50/60
          opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
      />

      {/* Completion badge — top right */}
      <div className="absolute top-3 right-3 z-10">
        <div
          className={`px-2.5 py-1 rounded-full text-[11px] font-bold text-white
            bg-gradient-to-r ${completionColor}
            shadow-sm transition-all duration-300 group-hover:scale-105`}
        >
          {completion}%
        </div>
      </div>

      {/* Preview area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
        {/* Animated icon */}
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4
            bg-gradient-to-br from-violet-100 to-indigo-100
            shadow-inner transition-all duration-500
            group-hover:from-violet-200 group-hover:to-indigo-200
            group-hover:scale-110 group-hover:rotate-3`}
        >
          <Edit
            size={26}
            className="text-indigo-500 group-hover:text-violet-600 transition-colors duration-300"
          />
        </div>
        <span className="text-slate-700 text-sm font-semibold text-center line-clamp-2 px-2">
          {title}
        </span>

        {/* Action buttons overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center gap-4
            bg-white/80 backdrop-blur-sm rounded-t-2xl
            transition-all duration-300
            ${isHovered ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onSelect) onSelect();
            }}
            className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-indigo-500 to-violet-600
              rounded-full shadow-lg shadow-indigo-300/40
              hover:scale-110 active:scale-95 transition-all duration-200 text-white"
            title="Edit"
          >
            <Edit size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onDelete) onDelete();
            }}
            className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-rose-500 to-pink-600
              rounded-full shadow-lg shadow-rose-300/40
              hover:scale-110 active:scale-95 transition-all duration-200 text-white"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 bg-white/70 backdrop-blur-sm border-t border-white/60 p-4">
        <div className="flex flex-col gap-2">
          <h5 className="text-sm font-bold text-slate-800 truncate">{title}</h5>
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <Clock size={11} />
            <span>{formattedDate}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 flex items-center gap-2">
          <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-1.5 rounded-full bg-gradient-to-r ${completionColor}
                transition-all duration-700 ease-out`}
              style={{ width: `${completion}%` }}
            />
          </div>
          <span className="text-[11px] font-bold text-slate-600 w-9 text-right">
            {completion}%
          </span>
        </div>
      </div>
    </div>
  );
};

// Template Card
export const TemplateCard = ({ thumbnailImg, isSelected, onSelect }) => {
  return (
    <div
      className={`group relative flex flex-col bg-white/70 backdrop-blur-sm border-2 overflow-hidden
        cursor-pointer rounded-2xl transition-all duration-300
        ${isSelected
          ? "border-indigo-500 shadow-xl shadow-indigo-500/20 scale-[1.02]"
          : "border-gray-200/80 hover:border-indigo-300 hover:shadow-lg hover:scale-[1.01]"
        }`}
      style={{ minHeight: 280 }}
      onClick={onSelect}
    >
      {thumbnailImg ? (
        <div className="relative w-full h-full overflow-hidden">
          <img
            src={thumbnailImg}
            alt="Template Preview"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {isSelected && (
            <div className="absolute top-3 right-3 z-20">
              <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center shadow-md">
                <Check size={16} className="text-white" />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="w-full flex-1 flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
          <div className="w-12 h-12 bg-slate-200 rounded-xl flex items-center justify-center mb-3 text-slate-400">
            <Edit size={20} />
          </div>
          <span className="text-slate-500 font-medium text-sm">No Preview</span>
        </div>
      )}
    </div>
  );
};
