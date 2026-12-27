import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import axiosWrapper from "../utils/AxiosWrapper";
import CustomButton from "../components/CustomButton";

const UpdatePassword = () => {
  const navigate = useNavigate();
  const { resetId, type } = useParams();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!resetId) {
      toast.error("Invalid or expired reset link.");
      navigate("/");
    }
  }, [resetId, navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    if (!type) {
      toast.error("Invalid reset password link.");
      return;
    }
    setIsLoading(true);
    toast.loading("Resetting your password...");

    try {
      const response = await axiosWrapper.post(
        `/${type}/update-password/${resetId}`,
        { password: newPassword, resetId }
      );

      toast.dismiss();
      if (response.data.success) {
        toast.success("Password reset successfully.");
        navigate("/");
      } else {
        toast.error(response.data.message || "Error resetting password.");
      }
    } catch (error) {
      toast.dismiss();
      toast.error(error.response?.data?.message || "Error resetting password.");
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    "w-full h-10 px-3 text-sm bg-paper border border-[rgba(31,27,22,0.12)] rounded-lg text-ink focus:outline-none focus:ring-2 focus:ring-cobalt focus:border-transparent";

  return (
    <div className="min-h-screen bg-paper text-ink flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-card border border-[rgba(31,27,22,0.08)] rounded-2xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(31,27,22,0.06)]">
        <h1 className="text-xl font-medium tracking-[-0.01em] text-ink">
          Set new password
        </h1>
        <p className="text-sm text-ink-muted mt-1 mb-6">
          Enter a new password for your account
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label
              className="block text-ink-secondary text-sm font-medium mb-1.5"
              htmlFor="newPassword"
            >
              New password
            </label>
            <input
              type="password"
              id="newPassword"
              onChange={(e) => setNewPassword(e.target.value)}
              value={newPassword}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label
              className="block text-ink-secondary text-sm font-medium mb-1.5"
              htmlFor="confirmPassword"
            >
              Confirm password
            </label>
            <input
              type="password"
              id="confirmPassword"
              onChange={(e) => setConfirmPassword(e.target.value)}
              value={confirmPassword}
              required
              className={inputClass}
            />
          </div>

          <div className="pt-2">
            <CustomButton type="submit" disabled={isLoading} className="w-full h-10">
              {isLoading ? "Resetting..." : "Reset password"}
            </CustomButton>
          </div>
        </form>
      </div>
      <Toaster position="bottom-center" />
    </div>
  );
};

export default UpdatePassword;
