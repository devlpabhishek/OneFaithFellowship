
import { NavLink } from "react-router-dom";

const sections = [
    {
        name: "Ask a Doubt",
        path: "/ask-doubt",
        icon: "❓",
        description: "Ask questions about faith"
    },
    {
        name: "Prayer Requests",
        path: "/prayer-requests",
        icon: "🙏",
        description: "Pray for one another"
    },
    {
        name: "Bible Topics",
        path: "/topics",
        icon: "📖",
        description: "Explore biblical topics"
    },
    {
        name: "Testimonies",
        path: "/testimonies",
        icon: "✨",
        description: "Share your testimony"
    }
];

function SectionLayout({ children }) {
    return (
        <div className="min-h-screen bg-[#FFFDFA]">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

                <div className="grid grid-cols-1 md:grid-cols-[230px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] gap-6">

                    {/* Desktop Sidebar */}
                    <aside className="hidden md:block">
                        <div className="sticky top-24 bg-white border border-[#E9DFC9] rounded-2xl p-4 shadow-sm">

                            <h2 className="text-lg font-bold text-[#3D3529] px-3 mb-4">
                                Fellowship
                            </h2>

                            <nav className="space-y-2">
                                {sections.map((section) => (
                                    <NavLink
                                        key={section.path}
                                        to={section.path}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 p-3 rounded-xl transition ${
                                                isActive
                                                    ? "bg-[#987A3F] text-white shadow-sm"
                                                    : "text-[#6E5831] hover:bg-[#F4EDDF]"
                                            }`
                                        }
                                    >
                                        <span className="text-xl">
                                            {section.icon}
                                        </span>

                                        <div className="min-w-0">
                                            <p className="font-semibold text-sm">
                                                {section.name}
                                            </p>
                                            <p className="text-xs opacity-75">
                                                {section.description}
                                            </p>
                                        </div>
                                    </NavLink>
                                ))}
                            </nav>

                            <div className="border-t border-[#E9DFC9] mt-5 pt-4 px-3">
                                <p className="text-xs text-[#8A806E]">
                                    Growing together in faith, love and prayer.
                                </p>
                            </div>

                        </div>
                    </aside>

                    {/* Mobile / Tablet Navigation */}
                    <div className="md:hidden overflow-x-auto">
                        <nav className="flex gap-2 min-w-max pb-2">
                            {sections.map((section) => (
                                <NavLink
                                    key={section.path}
                                    to={section.path}
                                    className={({ isActive }) =>
                                        `flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold whitespace-nowrap transition ${
                                            isActive
                                                ? "bg-[#987A3F] text-white border-[#987A3F]"
                                                : "bg-white text-[#6E5831] border-[#E9DFC9]"
                                        }`
                                    }
                                >
                                    <span>{section.icon}</span>
                                    {section.name}
                                </NavLink>
                            ))}
                        </nav>
                    </div>

                    {/* Main Content */}
                    <main className="min-w-0">
                        {children}
                    </main>

                </div>
            </div>
        </div>
    );
}

export default SectionLayout;
