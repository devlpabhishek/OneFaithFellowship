import { useState } from "react";
import { Link } from "react-router-dom";

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password.length < 8) {
      alert("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!formData.agreeTerms) {
      alert("Please accept the Terms and Conditions.");
      return;
    }

    alert("Registration functionality will be connected soon!");
  };

  const handleGoogleSignup = () => {
    alert("Google signup will be connected soon!");
  };

  return (
    <div className="min-h-screen bg-[#FFFDFA] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md">

        {/* Heading */}
        <div className="text-center mb-8">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#987A3F] flex items-center justify-center text-white text-3xl font-bold shadow-md">
            F
          </div>

          <h1 className="text-3xl font-bold text-[#6E5831] mt-5">
            Join Our Fellowship
          </h1>

          <p className="text-[#8A806E] mt-2">
            Connect, share and grow together in faith.
          </p>

        </div>

        {/* Signup Card */}
        <div className="bg-white border border-[#E9DFC9] rounded-2xl shadow-sm p-6 sm:p-8">

          <h2 className="text-xl font-semibold text-[#3D3529] mb-6">
            Create your account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-[#625642] mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                required
                className="w-full px-4 py-3 rounded-xl border border-[#E9DFC9] bg-[#FFFDFA] text-[#3D3529] outline-none focus:ring-2 focus:ring-[#987A3F]/30 focus:border-[#987A3F] transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#625642] mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-[#E9DFC9] bg-[#FFFDFA] text-[#3D3529] outline-none focus:ring-2 focus:ring-[#987A3F]/30 focus:border-[#987A3F] transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-[#625642] mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimum 8 characters"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  className="w-full px-4 py-3 pr-16 rounded-xl border border-[#E9DFC9] bg-[#FFFDFA] text-[#3D3529] outline-none focus:ring-2 focus:ring-[#987A3F]/30 focus:border-[#987A3F] transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#987A3F]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-[#625642] mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                required
                className="w-full px-4 py-3 rounded-xl border border-[#E9DFC9] bg-[#FFFDFA] text-[#3D3529] outline-none focus:ring-2 focus:ring-[#987A3F]/30 focus:border-[#987A3F] transition"
              />
            </div>

            {/* Terms */}
            <div>
              <label className="flex items-start gap-2 text-sm text-[#625642]">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  required
                  className="mt-1 accent-[#987A3F]"
                />

                <span>
                  I agree to the{" "}
                  <Link
                    to="/terms"
                    className="text-[#987A3F] font-semibold hover:underline"
                  >
                    Terms and Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    className="text-[#987A3F] font-semibold hover:underline"
                  >
                    Privacy Policy
                  </Link>.
                </span>
              </label>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              className="w-full py-3 bg-[#987A3F] text-white font-semibold rounded-xl hover:bg-[#80652F] transition shadow-sm"
            >
              Create Account
            </button>

          </form>

          {/* OR Divider
              Sizes are set inline so the layout holds even if Tailwind's CSS is out of date */}
          <div
            className="flex items-center"
            style={{ display: "flex", alignItems: "center", gap: "16px", margin: "24px 0" }}
          >
            <div
              className="flex-1 border-t border-[#E9DFC9]"
              style={{ flex: 1, borderTop: "1px solid #E9DFC9" }}
            ></div>
            <span className="text-sm text-[#A49A88]" style={{ fontSize: "14px" }}>
              OR
            </span>
            <div
              className="flex-1 border-t border-[#E9DFC9]"
              style={{ flex: 1, borderTop: "1px solid #E9DFC9" }}
            ></div>
          </div>

          {/* Google Signup Button
              Size: full width, 48px tall, 20x20 icon, 12px gap between icon and text */}
          <button
            type="button"
            onClick={handleGoogleSignup}
            className="rounded-xl border border-[#E9DFC9] bg-white text-[#3D3529] font-semibold hover:bg-[#FFFDFA] hover:border-[#987A3F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#987A3F]/40 transition shadow-sm cursor-pointer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              width: "100%",
              height: "48px",
              padding: "0 16px",
              fontSize: "16px",
              whiteSpace: "nowrap",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 48 48"
              aria-hidden="true"
              style={{ width: "20px", height: "20px", flexShrink: 0 }}
            >
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
              />
              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
              />
              <path
                fill="#FBBC05"
                d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
              />
            </svg>
            <span>Sign up with Google</span>
          </button>

          {/* Login Link */}
          <p className="text-center text-sm text-[#756B5B] mt-7">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#987A3F] font-bold hover:underline"
            >
              Login
            </Link>
          </p>

        </div>

        <p className="text-center text-xs text-[#A49A88] mt-6">
          A community built on faith, love and fellowship.
        </p>

      </div>
    </div>
  );
}

export default SignUp;