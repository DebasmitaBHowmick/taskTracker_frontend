import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Loader2 } from "lucide-react";


export default function Login() {
 const { login} = useAuth();

  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "",password: ""});

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  // Simple validation
  const validate = () => {
    const newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({...prev,[name]: value,}));

    if (errors[name]) { setErrors((prev) => ({ ...prev, [name]: "",}));}

    if (apiError) setApiError("");
  };


 const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setLoading(true);
  setApiError("");

  try {
    await login(form);
    navigate('/dahboard');
  } catch (err) {
    setApiError(err.message || "Login failed");
  } finally {
    setLoading(false);
  }
};
//console.log(localStorage.getItem("token"));

  return (
    <div className="min-h-screen bg-surface-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-slide-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-500 mb-4 shadow-lg shadow-brand-500/30">
            <span className="text-white text-xl font-bold">T</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-surface-900">
            Welcome back
          </h1>
          <p className="text-surface-800/60 mt-1 text-sm">
            Sign in to your TaskFlow account
          </p>
        </div>

        <div className="card p-8">
          {apiError && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-surface-800 mb-1.5">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className={`input-field ${errors.email ? "input-error" : ""}`}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-surface-800 mb-1.5">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className={`input-field ${errors.password ? "input-error" : ""}`}
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-500">
                  {errors.password}
                </p>
              )}
            </div>

            <button disabled={loading}
              className="btn-primary w-full mt-6" >
              {loading ? (
                <>
                <Loader2 className="w-4 h-4" />
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-surface-800/60 mt-5">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-brand-500 font-medium hover:underline" >
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}