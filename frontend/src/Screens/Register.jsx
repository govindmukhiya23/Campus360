import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { FiArrowLeft, FiUserPlus } from "react-icons/fi";
import axiosWrapper from "../utils/AxiosWrapper";
import CustomButton from "../components/CustomButton";

const ROLES = ["Student", "Faculty"];

const INITIAL_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  branchId: "",
  semester: "1",
};

const inputClass =
  "w-full h-10 px-3 text-sm bg-paper border border-[rgba(31,27,22,0.12)] rounded-lg text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-cobalt focus:border-transparent";

const labelClass = "block text-ink-secondary text-xs font-medium mb-1.5";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("Student");
  const [branches, setBranches] = useState([]);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const userToken = localStorage.getItem("userToken");
    const userType = localStorage.getItem("userType");
    if (userToken && userType) {
      navigate(`/${userType.toLowerCase()}`);
    }
  }, [navigate]);

  useEffect(() => {
    axiosWrapper
      .get("/branch")
      .then((res) => {
        if (res.data.success) {
          setBranches(res.data.data || []);
        }
      })
      .catch(() => {
        setBranches([]);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(formData.phone)) {
      toast.error("Phone number must be 10 digits");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        branchId: formData.branchId,
      };

      if (role === "Student") {
        payload.semester = Number(formData.semester);
      }

      const response = await axiosWrapper.post(
        `/${role.toLowerCase()}/register`,
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        toast.success("Account created. You can sign in now.");
        navigate(`/?type=${role.toLowerCase()}`);
      } else {
        toast.error(response.data.message || "Registration failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Back to sign in</span>
          </Link>

          <div className="inline-flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-cobalt text-white font-mono text-xs font-medium inline-flex items-center justify-center">
              C
            </span>
            <span className="font-semibold text-sm text-ink">Campus360</span>
          </div>
        </div>

        <div className="bg-card border border-[rgba(31,27,22,0.08)] rounded-2xl p-6 sm:p-8 shadow-[0_8px_24px_rgba(31,27,22,0.06)]">
          <div className="mb-6">
            <h1 className="text-xl font-medium tracking-[-0.01em] text-ink">
              Create account
            </h1>
            <p className="text-sm text-ink-muted mt-1">
              Quick sign-up for students and faculty
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1 p-1 bg-raised rounded-lg mb-6 border border-[rgba(31,27,22,0.06)]">
            {ROLES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRole(item)}
                className={`h-8 text-sm font-medium rounded-md transition-colors duration-150 ${
                  role === item
                    ? "bg-card text-ink shadow-[0_1px_2px_rgba(31,27,22,0.06)]"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass} htmlFor="firstName">
                  First name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="lastName">
                  Last name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass} htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="name@campus.edu"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass} htmlFor="phone">
                  Phone (10 digits)
                </label>
                <input
                  id="phone"
                  name="phone"
                  required
                  pattern="\d{10}"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`${inputClass} font-mono tabular-nums`}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="password">
                  Password (8+ chars)
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={8}
                  value={formData.password}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className={`grid gap-3 ${role === "Student" ? "grid-cols-2" : "grid-cols-1"}`}>
              <div>
                <label className={labelClass} htmlFor="branchId">
                  Branch
                </label>
                <select
                  id="branchId"
                  name="branchId"
                  required
                  value={formData.branchId}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">
                    {branches.length === 0
                      ? "No branches available"
                      : "Select branch"}
                  </option>
                  {branches.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              {role === "Student" && (
                <div>
                  <label className={labelClass} htmlFor="semester">
                    Semester
                  </label>
                  <select
                    id="semester"
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <option key={sem} value={sem}>
                        Semester {sem}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className="pt-2">
              <CustomButton
                type="submit"
                disabled={isSubmitting}
                className="w-full h-10"
              >
                <FiUserPlus className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? "Creating account..."
                    : `Create ${role.toLowerCase()} account`}
                </span>
              </CustomButton>
            </div>
          </form>

          <p className="mt-6 pt-5 border-t border-[rgba(31,27,22,0.08)] text-center text-sm text-ink-secondary">
            Already have an account?{" "}
            <Link to="/" className="text-cobalt font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
      <Toaster position="bottom-center" />
    </div>
  );
};

export default Register;
