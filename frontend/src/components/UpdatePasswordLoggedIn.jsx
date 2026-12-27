import React, { useState } from "react";
import { toast } from "react-hot-toast";
import axiosWrapper from "../utils/AxiosWrapper";
import { FiX } from "react-icons/fi";
import CustomButton from "./CustomButton";

const UpdatePasswordLoggedIn = ({ onClose }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const userToken = localStorage.getItem("userToken");
  const userType = localStorage.getItem("userType");

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axiosWrapper.post(
        `/${userType.toLowerCase()}/change-password`,
        {
          currentPassword,
          newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${userToken}`,
          },
        }
      );

      if (response.data.success) {
        toast.success("Password updated");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update password");
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    "w-full h-10 px-3 text-sm bg-paper border border-[rgba(31,27,22,0.12)] rounded-lg text-ink focus:outline-none focus:ring-2 focus:ring-cobalt focus:border-transparent";

  return (
    <section
      className="w-full h-full flex justify-center items-center bg-[#1f1b16]/40 backdrop-blur-[1px] fixed inset-0 z-50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md p-6 bg-card border border-[rgba(31,27,22,0.1)] rounded-xl shadow-[0_8px_24px_rgba(31,27,22,0.12)] animate-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center pb-4 mb-5 border-b border-[rgba(31,27,22,0.08)]">
          <h2 className="text-lg font-medium text-ink">Update password</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-ink-muted hover:text-ink hover:bg-raised transition-colors duration-150"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
        <form onSubmit={handlePasswordUpdate} className="space-y-4">
          <div>
            <label className="block text-ink-secondary text-sm font-medium mb-1.5">
              Current password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className="block text-ink-secondary text-sm font-medium mb-1.5">
              New password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className="block text-ink-secondary text-sm font-medium mb-1.5">
              Confirm new password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <CustomButton variant="secondary" onClick={onClose}>
              Cancel
            </CustomButton>
            <CustomButton type="submit" disabled={isLoading}>
              {isLoading ? "Updating..." : "Update password"}
            </CustomButton>
          </div>
        </form>
      </div>
    </section>
  );
};

export default UpdatePasswordLoggedIn;
