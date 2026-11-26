
import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../Assets/mainlogo.png";

function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="w-full bg-[#FFFDFA] border-b border-[#E9DFC9] shadow-sm sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8">

                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="flex items-center gap-2 min-w-0"
                    >
                        <div className="w-10 h-10 shrink-0 rounded-xl bg-[#987A3F] flex items-center justify-center overflow-hidden">
                            <img
                                src={logo}
                                alt="One Faith Fellowship"
                                className="w-full h-full object-contain"
                            />
                        </div>

                        <span className="text-lg sm:text-2xl font-bold text-[#6E5831] whitespace-nowrap">
                            One Faith <span className="text-[#B69A60]">Fellowship</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-3">

                        <Link
                            to="/login"
                            className="px-5 py-2.5 text-[#987A3F] font-semibold rounded-lg hover:bg-[#F4EDDF] transition"
                        >
                            Login
                        </Link>

                        <Link
                            to="/signup"
                            className="px-5 py-2.5 bg-[#987A3F] text-white font-semibold rounded-lg hover:bg-[#80652F] transition shadow-sm"
                        >
                            Sign Up
                        </Link>

                    </div>

                    {/* Mobile / Tablet Hamburger */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden flex items-center justify-center w-11 h-11 rounded-lg text-[#987A3F] hover:bg-[#F4EDDF] transition"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                    >
                        {menuOpen ? (
                            // Close icon
                            <svg
                                className="w-7 h-7"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        ) : (
                            // Hamburger icon
                            <svg
                                className="w-7 h-7"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        )}
                    </button>

                </div>

                {/* Mobile / Tablet Dropdown */}
                {menuOpen && (
                    <div
                        id="mobile-menu"
                        className="md:hidden border-t border-[#E9DFC9] py-4"
                    >
                        <div className="flex flex-col gap-2">

                            <Link
                                to="/login"
                                onClick={closeMenu}
                                className="w-full text-center px-5 py-3 text-[#987A3F] font-semibold rounded-lg hover:bg-[#F4EDDF] transition"
                            >
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                onClick={closeMenu}
                                className="w-full text-center px-5 py-3 bg-[#987A3F] text-white font-semibold rounded-lg hover:bg-[#80652F] transition"
                            >
                                Sign Up
                            </Link>

                        </div>
                    </div>
                )}

            </div>
        </nav>
    );
}

export default NavBar;
