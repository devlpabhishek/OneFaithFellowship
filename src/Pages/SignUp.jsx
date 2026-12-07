
import { useState } from "react";
import {
    Link,
    useNavigate,
    useLocation
} from "react-router-dom";

import { signUp } from "../Services/authService";

function SignUp() {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        agreeTerms: false,
    });

    const navigate = useNavigate();
    const location = useLocation();

    // Handle input changes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // Email and password signup
    const handleSubmit = async (e) => {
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

        try {
            setLoading(true);

            const data = await signUp({
                name: formData.fullName,
                email: formData.email,
                password: formData.password,
            });

            const redirectTo = location.state?.from || "/";

            if (data.user && data.session) {
                alert("Account created successfully!");

                // User is already authenticated
                navigate(redirectTo, { replace: true });

            } else if (data.user && !data.session) {
                alert(
                    "Account created successfully! Please check your email and verify your account before logging in."
                );

                // Email confirmation required
                navigate("/login", {
                    replace: true,
                    state: { from: redirectTo }
                });

            } else {
                alert("Signup completed. Please check your email.");

                navigate("/login", {
                    replace: true,
                    state: { from: redirectTo }
                });
            }

        } catch (error) {
            alert(error.message || "Signup failed. Please try again.");

        } finally {
            setLoading(false);
        }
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
                            disabled={loading}
                            className="w-full py-3 bg-[#987A3F] text-white font-semibold rounded-xl hover:bg-[#80652F] transition shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>

                    </form>

                    {/* Login Link */}
                    <p className="text-center text-sm text-[#756B5B] mt-7">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            state={location.state}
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
