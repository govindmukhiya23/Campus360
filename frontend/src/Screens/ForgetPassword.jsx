import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { FiArrowLeft } from "react-icons/fi";
import axiosWrapper from "../utils/AxiosWrapper";
import CustomButton from "../components/CustomButton";

const USER_TYPES = {
  STUDENT: "Student",
  FACULTY: "Faculty",
  ADMIN: "Admin",
};

const ForgetPassword = () => {
  const navigate = useNavigate();
  const userToken = localStorage.getItem("userToken");
  const [selected, setSelected] = useState(USER_TYPES.STUDENT);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const userType = localStorage.getItem("userType");
    if (userToken && userType) {
      navigate(`/${userType.toLowerCase()}`);
    }
  }, [userToken, navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    toast.loading("Sending reset mail...");
    if (email === "") {
      toast.dismiss();
      toast.error("Please enter your email");
      return;
    }
    try {
      const resp = await axiosWrapper.post(
        `/${selected.toLowerCase()}/forget-password`,
        { email },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (resp.data.success) {
        toast.dismiss();
        toast.success(resp.data.message);
      } else {
        toast.dismiss();
        toast.error(resp.data.message);
      }
    } catch (error) {
      toast.dismiss();
      console.error(error);
      toast.error(error.response?.data?.message || "Error sending reset mail");
    } finally {
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-ink-secondary hover:text-ink mb-6"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to sign in</span>
        </Link>

        <div className="bg-card border border-[rgba(31,27,22,0.08)] rounded-2xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(31,27,22,0.06)]">
          <h1 className="text-xl font-medium tracking-[-0.01em] text-ink">
            Reset password
          </h1>
          <p className="text-sm text-ink-muted mt-1 mb-6">
            Choose your account type and enter your email
          </p>

          <div className="grid grid-cols-3 gap-1 p-1 bg-raised rounded-lg mb-6 border border-[rgba(31,27,22,0.06)]">
            {Object.values(USER_TYPES).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelected(type)}
                className={`h-8 text-sm font-medium rounded-md transition-colors duration-150 ${
                  selected === type
                    ? "bg-card text-ink shadow-[0_1px_2px_rgba(31,27,22,0.06)]"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label
                className="block text-ink-secondary text-sm font-medium mb-1.5"
                htmlFor="email"
              >
                {selected} email
              </label>
              <input
                type="email"
                id="email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
                placeholder="name@campus.edu"
                className="w-full h-10 px-3 text-sm bg-paper border border-[rgba(31,27,22,0.12)] rounded-lg text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-cobalt focus:border-transparent"
              />
            </div>
            <CustomButton type="submit" className="w-full h-10">
              Send reset link
            </CustomButton>
          </form>
        </div>
      </div>
      <Toaster position="bottom-center" />
    </div>
  );
};

export default ForgetPassword;
