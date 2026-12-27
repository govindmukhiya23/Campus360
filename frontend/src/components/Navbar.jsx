import React from "react";
import { FiLogOut } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";
import CustomButton from "./CustomButton";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const userType = localStorage.getItem("userType");
  const roleLabel = location.state?.type || userType || "Portal";

  const logouthandler = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userType");
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-30 h-14 bg-card border-b border-[rgba(31,27,22,0.08)] px-6">
      <div className="max-w-[1440px] h-full flex justify-between items-center mx-auto">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-md px-1"
          >
            <span className="w-6 h-6 rounded-md bg-cobalt text-white font-mono text-xs font-medium inline-flex items-center justify-center">
              C
            </span>
            <span className="font-semibold text-base tracking-[-0.01em] text-ink">
              Campus360
            </span>
          </button>
          <span className="text-ink-muted text-sm">/</span>
          <span className="text-sm text-ink-secondary font-medium">
            {roleLabel}
          </span>
        </div>

        <CustomButton variant="secondary" onClick={logouthandler}>
          <FiLogOut className="w-4 h-4 text-ink-secondary" />
          <span>Sign out</span>
        </CustomButton>
      </div>
    </header>
  );
};

export default Navbar;
