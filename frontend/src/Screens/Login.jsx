import React, { useState, useEffect } from "react";
import { FiLogIn, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { setUserToken } from "../redux/actions";
import { useDispatch } from "react-redux";
import CustomButton from "../components/CustomButton";
import axiosWrapper from "../utils/AxiosWrapper";

const USER_TYPES = {
  STUDENT: "Student",
  FACULTY: "Faculty",
  ADMIN: "Admin",
};

const ROLE_NOTES = {
  Student:
    "View attendance, exam schedules, marks, study materials, and submit course feedback.",
  Faculty:
    "Mark class attendance, publish marks, upload materials, and look up student records.",
  Admin:
    "Manage students, faculty, branches, subjects, notices, and feedback cycles.",
};

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const type = searchParams.get("type");

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [selected, setSelected] = useState(USER_TYPES.STUDENT);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUserTypeSelect = (userTypeValue) => {
    setSelected(userTypeValue);
    setSearchParams({ type: userTypeValue.toLowerCase() });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axiosWrapper.post(
        `/${selected.toLowerCase()}/login`,
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      const { token } = response.data.data;
      localStorage.setItem("userToken", token);
      localStorage.setItem("userType", selected);
      dispatch(setUserToken(token));
      navigate(`/${selected.toLowerCase()}`);
    } catch (error) {
      toast.dismiss();
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const userToken = localStorage.getItem("userToken");
    const userType = localStorage.getItem("userType");
    if (userToken && userType) {
      navigate(`/${userType.toLowerCase()}`);
    }
  }, [navigate]);

  useEffect(() => {
    if (type) {
      const capitalizedType = type.charAt(0).toUpperCase() + type.slice(1);
      if (Object.values(USER_TYPES).includes(capitalizedType)) {
        setSelected(capitalizedType);
      }
    }
  }, [type]);

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col justify-between px-4 sm:px-8 py-6">
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <div className="inline-flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-md bg-cobalt text-white font-mono text-xs font-medium inline-flex items-center justify-center">
            C
          </span>
          <span className="font-semibold text-base tracking-[-0.01em] text-ink">
            Campus360
          </span>
        </div>

        <Link
          to="/register"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
        >
          <span>Create account</span>
          <FiArrowRight className="w-4 h-4" />
        </Link>
      </header>

      <main className="max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center py-8">
        <div className="md:col-span-6 space-y-5">
          <p className="text-xs font-mono text-cobalt tracking-wide">
            CAMPUS PORTAL · {selected.toUpperCase()}
          </p>

          <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] leading-[1.15] text-ink">
            Academic records, attendance, and coursework in one ledger
          </h1>

          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-md">
            {ROLE_NOTES[selected]}
          </p>

          <div className="pt-4 border-t border-[rgba(31,27,22,0.08)] flex flex-wrap items-center gap-6 text-xs font-mono text-ink-muted tabular-nums">
            <span>3 PORTALS</span>
            <span>ATTENDANCE · MARKS · EXAMS</span>
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="bg-card border border-[rgba(31,27,22,0.08)] rounded-2xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(31,27,22,0.06)]">
            <div className="mb-6">
              <h2 className="text-xl font-medium tracking-[-0.01em] text-ink">
                Sign in
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                Select your role and enter your credentials
              </p>
            </div>

            <div className="grid grid-cols-3 gap-1 p-1 bg-raised rounded-lg mb-6 border border-[rgba(31,27,22,0.06)]">
              {Object.values(USER_TYPES).map((userTypeValue) => (
                <button
                  key={userTypeValue}
                  type="button"
                  onClick={() => handleUserTypeSelect(userTypeValue)}
                  className={`h-8 text-sm font-medium rounded-md transition-colors duration-150 ${
                    selected === userTypeValue
                      ? "bg-card text-ink shadow-[0_1px_2px_rgba(31,27,22,0.06)]"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {userTypeValue}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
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
                  required
                  placeholder="name@campus.edu"
                  className="w-full h-10 px-3 text-sm bg-paper border border-[rgba(31,27,22,0.12)] rounded-lg text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-cobalt focus:border-transparent"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    className="block text-ink-secondary text-sm font-medium"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <Link
                    className="text-xs font-medium text-cobalt hover:underline"
                    to="/forget-password"
                  >
                    Forgot password
                  </Link>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    required
                    className="w-full h-10 pl-3 pr-10 text-sm bg-paper border border-[rgba(31,27,22,0.12)] rounded-lg text-ink focus:outline-none focus:ring-2 focus:ring-cobalt focus:border-transparent"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink p-1"
                  >
                    {showPassword ? (
                      <FiEyeOff className="w-4 h-4" />
                    ) : (
                      <FiEye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <CustomButton
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-10"
                >
                  <span>
                    {isSubmitting ? "Signing in..." : `Sign in as ${selected}`}
                  </span>
                  <FiLogIn className="w-4 h-4" />
                </CustomButton>
              </div>
            </form>

            <p className="mt-6 pt-5 border-t border-[rgba(31,27,22,0.08)] text-center text-sm text-ink-secondary">
              New student or faculty?{" "}
              <Link to="/register" className="text-cobalt font-medium hover:underline">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </main>

      <footer className="max-w-5xl w-full mx-auto text-xs text-ink-muted">
        Campus360 · College Management System
      </footer>
      <Toaster position="bottom-center" />
    </div>
  );
};

export default Login;
