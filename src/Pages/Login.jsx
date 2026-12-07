
import { useState } from "react";
import {
    Link,
    useNavigate,
    useLocation
} from "react-router-dom";

import { login } from "../Services/authService";

function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        rememberMe: false,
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

    // Email and password login
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            alert("Please enter your email and password.");
            return;
        }

        try {
            setLoading(true);

            await login({
                email: formData.email,
                password: formData.password,
            });

            alert("Login successful!");

            // Return to the page the user originally wanted
            const redirectTo = location.state?.from || "/";

            navigate(redirectTo, { replace: true });

        } catch (error) {
            alert(error.message || "Login failed. Please try again.");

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
                        Welcome Back
                    </h1>

                    <p className="text-[#8A806E] mt-2">
                        Continue growing together in faith.
                    </p>
                </div>

                {/* Login Card */}
                <div className="bg-white border border-[#E9DFC9] rounded-2xl shadow-sm p-6 sm:p-8">

                    <h2 className="text-xl font-semibold text-[#3D3529] mb-6">
                        Login to your account
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-5">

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
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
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

                        {/* Remember Me / Forgot Password */}
                        <div className="flex items-center justify-between gap-3 text-sm">

                            <label className="flex items-center gap-2 text-[#625642]">
                                <input
                                    type="checkbox"
                                    name="rememberMe"
                                    checked={formData.rememberMe}
                                    onChange={handleChange}
                                    className="accent-[#987A3F]"
                                />
                                Remember me
                            </label>

                            <Link
                                to="/forgot-password"
                                className="text-[#987A3F] font-semibold hover:underline"
                            >
                                Forgot Password?
                            </Link>

                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-[#987A3F] text-white font-semibold rounded-xl hover:bg-[#80652F] transition shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    {/* Signup Link */}
                    <p className="text-center text-sm text-[#756B5B] mt-7">
                        Don't have an account?{" "}
                        <Link
                            to="/signup"
                            state={location.state}
                            className="text-[#987A3F] font-bold hover:underline"
                        >
                            Sign Up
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

export default Login;
