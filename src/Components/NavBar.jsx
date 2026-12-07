import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink } from "react-router-dom";
import logo from "../Assets/mainlogo.png";

import { supabase } from "../lib/supabaseClient";
import { logout, updateProfile } from "../Services/authService";

const menuItems = [
    { name: "Home", path: "/", icon: "🏠" },
    { name: "Ask a Doubt", path: "/ask-doubt", icon: "❓" },
    { name: "Prayer Requests", path: "/prayer-requests", icon: "🙏" },
    { name: "Bible Topics", path: "/topics", icon: "📖" },
    { name: "Testimonies", path: "/testimonies", icon: "✨" },
    // Only shown when the user is logged in
    { name: "Your Posts", path: "/my-posts", icon: "📝", authOnly: true },
];

const formFields = [
    { label: "First Name", name: "firstName", type: "text" },
    { label: "Surname", name: "surname", type: "text" },
    { label: "Mobile Number", name: "mobileNumber", type: "tel" },
    { label: "Email Address", name: "email", type: "email" },
];

// Drawer styles (plain CSS so it works regardless of Tailwind config)
const drawerCss = `
@keyframes ofmSlide { from { transform: translateX(100%); } to { transform: translateX(0); } }
@keyframes ofmFade { from { opacity: 0; } to { opacity: 1; } }

.ofm-overlay {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0;
    z-index: 9999;
    background: rgba(0, 0, 0, 0.4);
    animation: ofmFade 0.2s ease-out;
}

/* Desktop: 25% of the screen */
.ofm-drawer {
    position: fixed; top: 0; right: 0;
    height: 100vh; height: 100dvh;
    width: 25vw; min-width: 320px; max-width: 450px;
    box-sizing: border-box;
    background: #FFFDFA;
    border-left: 1px solid #E9DFC9;
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.18);
    display: flex; flex-direction: column;
    overflow: hidden;
    animation: ofmSlide 0.25s ease-out;
    color: #3D3529;
}

/* Tablet */
@media (max-width: 1024px) {
    .ofm-drawer { width: 40vw; min-width: 320px; }
}

/* Mobile */
@media (max-width: 640px) {
    .ofm-drawer { width: 85vw; min-width: 0; max-width: 380px; }
}

.ofm-header {
    display: flex; align-items: center; justify-content: space-between;
    gap: 12px; padding: 18px 20px;
    border-bottom: 1px solid #E9DFC9; flex-shrink: 0;
}
.ofm-brand { display: flex; align-items: center; gap: 12px; min-width: 0; }
.ofm-brand-logo {
    width: 40px; height: 40px; flex-shrink: 0;
    border-radius: 12px; background: #987A3F; overflow: hidden;
}
.ofm-brand-logo img { width: 100%; height: 100%; object-fit: contain; }
.ofm-brand-title {
    margin: 0; font-size: 16px; font-weight: 700; color: #6E5831;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.ofm-brand-sub { margin: 2px 0 0; font-size: 12px; color: #8A806E; }

.ofm-close {
    width: 36px; height: 36px; flex-shrink: 0;
    border: none; border-radius: 50%; background: transparent;
    color: #987A3F; font-size: 20px; cursor: pointer;
}
.ofm-close:hover { background: #F4EDDF; }

.ofm-body { flex: 1; min-height: 0; overflow-y: auto; padding: 20px; }

.ofm-section-title {
    margin: 0 0 12px; padding: 0 8px;
    font-size: 12px; font-weight: 700; letter-spacing: 0.08em;
    text-transform: uppercase; color: #A49A88;
}

.ofm-nav { display: flex; flex-direction: column; gap: 4px; }
.ofm-nav-link {
    display: flex; align-items: center; gap: 12px;
    padding: 12px 16px; border-radius: 12px;
    text-decoration: none; color: #6E5831;
    font-size: 14px; font-weight: 600;
    transition: background 0.15s;
}
.ofm-nav-link:hover { background: #F4EDDF; }
.ofm-nav-link.active { background: #987A3F; color: #fff; }
.ofm-nav-icon { font-size: 18px; }

.ofm-divider { border: 0; border-top: 1px solid #E9DFC9; margin: 24px 0; }

.ofm-user { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 8px 0 16px; }
.ofm-avatar {
    width: 80px; height: 80px; border-radius: 50%;
    background: #F4EDDF; display: flex; align-items: center; justify-content: center;
    margin-bottom: 12px;
}
.ofm-name { margin: 0; font-size: 18px; font-weight: 700; color: #3D3529; word-break: break-word; }
.ofm-email { margin: 4px 0 0; font-size: 12px; color: #8A806E; word-break: break-all; }
.ofm-badge {
    margin-top: 12px; padding: 6px 16px; border-radius: 999px;
    background: #F4EDDF; color: #987A3F; font-size: 12px; font-weight: 600;
}

.ofm-details { border-top: 1px solid #E9DFC9; padding-top: 20px; display: flex; flex-direction: column; gap: 16px; }
.ofm-detail-label { margin: 0 0 4px; font-size: 12px; color: #8A806E; }
.ofm-detail-value { margin: 0; font-size: 14px; font-weight: 600; color: #3D3529; word-break: break-all; }

.ofm-btn {
    display: block; width: 100%; box-sizing: border-box;
    padding: 12px 0; border-radius: 12px; border: 1px solid transparent;
    font-size: 16px; font-weight: 600; text-align: center;
    text-decoration: none; cursor: pointer; transition: background 0.15s;
}
.ofm-btn:disabled { opacity: 0.6; cursor: not-allowed; }
.ofm-btn-primary { background: #987A3F; color: #fff; }
.ofm-btn-primary:hover:not(:disabled) { background: #80652F; }
.ofm-btn-outline { background: transparent; color: #6E5831; border-color: #E9DFC9; }
.ofm-btn-outline:hover { background: #F4EDDF; }
.ofm-btn-danger {
    background: #FEF2F2; color: #DC2626;
    display: flex; align-items: center; justify-content: center; gap: 12px;
}
.ofm-btn-danger:hover { background: #FEE2E2; }
.ofm-btn + .ofm-btn { margin-top: 12px; }

.ofm-form { display: flex; flex-direction: column; gap: 16px; }
.ofm-label { display: block; margin-bottom: 8px; font-size: 14px; font-weight: 600; color: #625642; }
.ofm-input {
    width: 100%; box-sizing: border-box;
    padding: 12px 14px; border-radius: 12px;
    border: 1px solid #E9DFC9; background: #fff;
    font-size: 16px; font-family: inherit; outline: none;
}
.ofm-input:focus { border-color: #987A3F; box-shadow: 0 0 0 3px rgba(152, 122, 63, 0.2); }

.ofm-footer {
    border-top: 1px solid #E9DFC9; flex-shrink: 0;
    padding: 20px 20px calc(20px + env(safe-area-inset-bottom, 0px));
}
.ofm-footer-note { margin: 16px 0 0; text-align: center; font-size: 12px; color: #A49A88; }
`;

function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editing, setEditing] = useState(false);

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    const [profileData, setProfileData] = useState({
        firstName: "",
        surname: "",
        mobileNumber: "",
        email: "",
    });

    // Get logged-in user
    useEffect(() => {
        let mounted = true;

        const getSession = async () => {
            const { data, error } = await supabase.auth.getSession();

            if (!error && mounted) {
                setUser(data.session?.user ?? null);
            }
        };

        getSession();

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            setMenuOpen(false);
            setEditing(false);
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    // Load profile details
    useEffect(() => {
        if (!user) {
            setProfileData({
                firstName: "",
                surname: "",
                mobileNumber: "",
                email: "",
            });
            return;
        }

        const metadata = user.user_metadata || {};
        const fullName = metadata.display_name || "";
        const nameParts = fullName.split(" ");

        setProfileData({
            firstName: metadata.first_name || nameParts[0] || "",
            surname: metadata.surname || nameParts.slice(1).join(" ") || "",
            mobileNumber: metadata.mobile_number || "",
            email: user.email || "",
        });
    }, [user]);

    // Close drawer
    const closeMenu = () => {
        setMenuOpen(false);
        setEditing(false);
    };

    const openMenu = () => {
        setEditing(false);
        setMenuOpen(true);
    };

    // Lock page scroll + close on Escape while the drawer is open
    useEffect(() => {
        if (!menuOpen) return;

        const html = document.documentElement;
        const body = document.body;

        const prevHtmlOverflow = html.style.overflow;
        const prevBodyOverflow = body.style.overflow;
        const prevBodyPadding = body.style.paddingRight;

        const scrollbarWidth = window.innerWidth - html.clientWidth;
        html.style.overflow = "hidden";
        body.style.overflow = "hidden";
        if (scrollbarWidth > 0) {
            body.style.paddingRight = `${scrollbarWidth}px`;
        }

        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                setMenuOpen(false);
                setEditing(false);
            }
        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            html.style.overflow = prevHtmlOverflow;
            body.style.overflow = prevBodyOverflow;
            body.style.paddingRight = prevBodyPadding;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [menuOpen]);

    // Handle profile inputs
    const handleChange = (e) => {
        const { name, value } = e.target;

        setProfileData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Save profile
    const handleSaveProfile = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            await updateProfile(profileData);

            const { data, error } = await supabase.auth.getUser();
            if (error) throw error;

            setUser(data.user);
            setEditing(false);

            alert(
                "Profile updated successfully. If you changed your email, please check your inbox for confirmation."
            );
        } catch (error) {
            alert(error.message || "Unable to update profile.");
        } finally {
            setLoading(false);
        }
    };

    // Logout
    const handleLogout = async () => {
        try {
            await logout();
            closeMenu();
            alert("Logged out successfully!");
        } catch (error) {
            alert(error.message || "Logout failed.");
        }
    };

    const detailRows = [
        { label: "First Name", value: profileData.firstName },
        { label: "Surname", value: profileData.surname },
        { label: "Mobile Number", value: profileData.mobileNumber },
        { label: "Email Address", value: user?.email },
    ];

    // Side drawer (plain JSX, NOT a component, so inputs keep focus while typing)
    const sideMenu = (
        <div className="ofm-overlay" onClick={closeMenu}>
            <style>{drawerCss}</style>

            <aside
                className="ofm-drawer"
                role="dialog"
                aria-label="Menu and account"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="ofm-header">
                    <div className="ofm-brand">
                        <div className="ofm-brand-logo">
                            <img src={logo} alt="One Faith Fellowship" />
                        </div>
                        <div style={{ minWidth: 0 }}>
                            <h2 className="ofm-brand-title">One Faith Fellowship</h2>
                            <p className="ofm-brand-sub">Menu &amp; Account</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="ofm-close"
                        onClick={closeMenu}
                        aria-label="Close menu"
                    >
                        ✕
                    </button>
                </div>

                {/* Scrollable content */}
                <div className="ofm-body">
                    {/* Navigation */}
                    <section>
                        <h3 className="ofm-section-title">Navigation</h3>

                        <nav className="ofm-nav">
                            {menuItems
                                .filter((item) => !item.authOnly || user)
                                .map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end={item.path === "/"}
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            `ofm-nav-link${isActive ? " active" : ""}`
                                        }
                                    >
                                        <span className="ofm-nav-icon">{item.icon}</span>
                                        <span>{item.name}</span>
                                    </NavLink>
                                ))}
                        </nav>
                    </section>

                    <hr className="ofm-divider" />

                    {/* Logged in: profile */}
                    {user && (
                        <section>
                            <h3 className="ofm-section-title">My Account</h3>

                            {!editing ? (
                                <>
                                    <div className="ofm-user">
                                        <div className="ofm-avatar">
                                            <svg
                                                width="44"
                                                height="44"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="#987A3F"
                                            >
                                                <path
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M20 21a8 8 0 0 0-16 0m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                                                />
                                            </svg>
                                        </div>

                                        <h3 className="ofm-name">
                                            {profileData.firstName} {profileData.surname}
                                        </h3>
                                        <p className="ofm-email">{user.email}</p>
                                        <span className="ofm-badge">Fellowship Member</span>
                                    </div>

                                    <div className="ofm-details">
                                        {detailRows.map((row) => (
                                            <div key={row.label}>
                                                <p className="ofm-detail-label">{row.label}</p>
                                                <p className="ofm-detail-value">
                                                    {row.value || "Not added"}
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        type="button"
                                        className="ofm-btn ofm-btn-primary"
                                        style={{ marginTop: 24 }}
                                        onClick={() => setEditing(true)}
                                    >
                                        ✏️ Edit Profile
                                    </button>
                                </>
                            ) : (
                                <>
                                    <div style={{ marginBottom: 20 }}>
                                        <h3
                                            className="ofm-name"
                                            style={{ color: "#6E5831" }}
                                        >
                                            Edit Your Profile
                                        </h3>
                                        <p
                                            className="ofm-email"
                                            style={{ wordBreak: "normal" }}
                                        >
                                            Update your personal information.
                                        </p>
                                    </div>

                                    <form className="ofm-form" onSubmit={handleSaveProfile}>
                                        {formFields.map((field) => (
                                            <div key={field.name}>
                                                <label
                                                    className="ofm-label"
                                                    htmlFor={`profile-${field.name}`}
                                                >
                                                    {field.label}
                                                </label>

                                                <input
                                                    id={`profile-${field.name}`}
                                                    className="ofm-input"
                                                    type={field.type}
                                                    name={field.name}
                                                    value={profileData[field.name]}
                                                    onChange={handleChange}
                                                    placeholder={`Enter ${field.label.toLowerCase()}`}
                                                    required={field.name !== "mobileNumber"}
                                                />
                                            </div>
                                        ))}

                                        <div>
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="ofm-btn ofm-btn-primary"
                                            >
                                                {loading ? "Saving..." : "Save Changes"}
                                            </button>

                                            <button
                                                type="button"
                                                className="ofm-btn ofm-btn-outline"
                                                onClick={() => setEditing(false)}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                </>
                            )}
                        </section>
                    )}

                    {/* Logged out */}
                    {!user && (
                        <section>
                            <p
                                className="ofm-email"
                                style={{ margin: "0 0 16px", fontSize: 14, wordBreak: "normal" }}
                            >
                                Login to access your profile and manage your account.
                            </p>

                            <Link
                                to="/login"
                                onClick={closeMenu}
                                className="ofm-btn ofm-btn-outline"
                                style={{ color: "#987A3F" }}
                            >
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                onClick={closeMenu}
                                className="ofm-btn ofm-btn-primary"
                            >
                                Sign Up
                            </Link>
                        </section>
                    )}
                </div>

                {/* Footer */}
                {user && (
                    <div className="ofm-footer">
                        <button
                            type="button"
                            className="ofm-btn ofm-btn-danger"
                            onClick={handleLogout}
                        >
                            <span>↪</span>
                            Logout
                        </button>

                        <p className="ofm-footer-note">
                            Growing together in faith, love and prayer.
                        </p>
                    </div>
                )}
            </aside>
        </div>
    );

    return (
        <>
            {/* Main Navbar */}
            <nav className="w-full bg-[#FFFDFA] border-b border-[#E9DFC9] shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">

                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 min-w-0">
                            <div className="w-10 h-10 shrink-0 rounded-xl bg-[#987A3F] overflow-hidden">
                                <img
                                    src={logo}
                                    alt="One Faith Fellowship"
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            <span className="text-base sm:text-2xl font-bold text-[#6E5831] whitespace-nowrap">
                                One Faith <span className="text-[#B69A60]">Fellowship</span>
                            </span>
                        </Link>

                        {/* Desktop Actions */}
                        <div className="hidden md:flex items-center gap-3">
                            {!user ? (
                                <>
                                    <Link
                                        to="/login"
                                        className="px-5 py-2.5 text-[#987A3F] font-semibold rounded-lg hover:bg-[#F4EDDF]"
                                    >
                                        Login
                                    </Link>

                                    <Link
                                        to="/signup"
                                        className="px-5 py-2.5 bg-[#987A3F] text-white font-semibold rounded-lg hover:bg-[#80652F]"
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            ) : (
                                <span className="text-sm text-[#6E5831] font-medium">
                                    Welcome, {profileData.firstName || "Member"}
                                </span>
                            )}

                            <button
                                type="button"
                                onClick={openMenu}
                                aria-label="Open side menu"
                                aria-expanded={menuOpen}
                                className="w-11 h-11 rounded-xl bg-[#F4EDDF] text-[#987A3F] hover:bg-[#E9DFC9] flex items-center justify-center transition"
                            >
                                <span className="text-2xl">☰</span>
                            </button>
                        </div>

                        {/* Mobile Actions */}
                        <button
                            type="button"
                            onClick={openMenu}
                            aria-label="Open side menu"
                            aria-expanded={menuOpen}
                            className="md:hidden w-11 h-11 shrink-0 rounded-xl bg-[#F4EDDF] text-[#987A3F] flex items-center justify-center"
                        >
                            <span className="text-2xl">☰</span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Rendered into <body> so it always sticks to the right edge of the screen */}
            {menuOpen && createPortal(sideMenu, document.body)}
        </>
    );
}

export default NavBar;