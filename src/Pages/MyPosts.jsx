import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

// Column in your tables that stores the author's user id
const USER_COLUMN = "user_id";

const categories = ["All", "Posts", "Testimonies", "Doubts", "Prayer Requests"];

const tableConfig = [
    { table: "posts", type: "Posts", icon: "💬" },
    { table: "testimonies", type: "Testimonies", icon: "🕊️" },
    { table: "doubts", type: "Doubts", icon: "📖" },
    { table: "prayer_requests", type: "Prayer Requests", icon: "🙏" },
];

const pageCss = `
@keyframes mpSpin { to { transform: rotate(360deg); } }
.mp-page { min-height: 100vh; background: #FFFDFA; color: #3D3529; }
.mp-page *, .mp-page *::before, .mp-page *::after { box-sizing: border-box; }
.mp-main { width: 100%; max-width: 1024px; margin: 0 auto; padding: 40px 32px; }
.mp-eyebrow { margin: 0 0 4px; font-size: 12px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #987A3F; }
.mp-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 24px; }
.mp-title { margin: 0; font-size: 30px; font-weight: 700; color: #6E5831; }
.mp-sub { margin: 8px 0 0; font-size: 14px; color: #8A806E; }
.mp-count { padding: 8px 16px; border-radius: 999px; background: #F4EDDF; color: #987A3F; font-size: 12px; font-weight: 600; }
.mp-filters-wrap { margin-bottom: 28px; padding-bottom: 8px; overflow-x: auto; }
.mp-filters { display: flex; gap: 8px; min-width: max-content; }
.mp-pill { padding: 10px 20px; border-radius: 999px; border: 1px solid #E9DFC9; background: #fff; color: #6E5831; font-family: inherit; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.mp-pill:hover { border-color: #987A3F; background: #F8F2E7; }
.mp-pill.active { border-color: #987A3F; background: #987A3F; color: #fff; }
.mp-box { padding: 64px 20px; text-align: center; border: 1px solid #E9DFC9; border-radius: 16px; background: #fff; }
.mp-empty { border: 1px dashed #DCCDAF; border-radius: 24px; }
.mp-spinner { width: 36px; height: 36px; margin: 0 auto 16px; border: 4px solid #E9DFC9; border-top-color: #987A3F; border-radius: 50%; animation: mpSpin 0.8s linear infinite; }
.mp-box h3 { margin: 12px 0 0; font-size: 18px; color: #6E5831; }
.mp-box p { margin: 8px auto 0; max-width: 440px; font-size: 14px; line-height: 1.7; color: #8A806E; }
.mp-btn { display: inline-block; margin-top: 20px; padding: 10px 20px; border-radius: 12px; background: #987A3F; color: #fff; font-size: 14px; font-weight: 600; text-decoration: none; }
.mp-btn:hover { background: #806638; }
.mp-posts { display: flex; flex-direction: column; gap: 20px; }
.mp-card { padding: 24px; border: 1px solid #E9DFC9; border-radius: 16px; background: #fff; box-shadow: 0 2px 12px rgba(110,88,49,0.04); transition: border-color 0.2s, box-shadow 0.2s; }
.mp-card:hover { border-color: #D6C39E; box-shadow: 0 5px 18px rgba(110,88,49,0.08); }
.mp-card-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; }
.mp-type { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 999px; background: #F8F2E7; color: #987A3F; font-size: 12px; font-weight: 700; }
.mp-date { font-size: 12px; color: #A49A88; }
.mp-content { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; font-size: 16px; line-height: 1.75; color: #514635; }
@media (max-width: 640px) {
    .mp-main { padding: 28px 16px; }
    .mp-title { font-size: 24px; }
    .mp-card { padding: 20px; }
    .mp-content { font-size: 14px; }
}
`;

function getContent(item) {
    return (
        item.content || item.body || item.post || item.testimony ||
        item.prayer_request || item.question || item.description ||
        item.title || "Untitled"
    );
}

function MyPosts() {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState("All");
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const load = async () => {
            setLoading(true);

            const { data: { session }, error: authError } =
                await supabase.auth.getSession();

            if (!mounted) return;

            if (authError || !session) {
                navigate("/login", { replace: true });
                return;
            }

            const results = await Promise.all(
                tableConfig.map(async (config) => {
                    const { data, error } = await supabase
                        .from(config.table)
                        .select("*")
                        .eq(USER_COLUMN, session.user.id)
                        .order("created_at", { ascending: false });

                    if (error) {
                        console.error(`Error loading ${config.table}:`, error);
                        return [];
                    }

                    return (data || []).map((item) => ({
                        ...item,
                        type: config.type,
                        icon: config.icon,
                        displayContent: getContent(item),
                    }));
                })
            );

            if (!mounted) return;

            setItems(
                results.flat().sort(
                    (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)
                )
            );
            setLoading(false);
        };

        load();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                if (!session) navigate("/login", { replace: true });
            }
        );

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, [navigate]);

    const filtered =
        activeCategory === "All"
            ? items
            : items.filter((item) => item.type === activeCategory);

    const formatDate = (date) =>
        date
            ? new Date(date).toLocaleDateString("en-IN", {
                  day: "numeric", month: "short", year: "numeric",
              })
            : "";

    return (
        <div className="mp-page">
            <style>{pageCss}</style>

            <main className="mp-main">
                <div className="mp-head">
                    <div>
                        <p className="mp-eyebrow">YOUR ACTIVITY</p>
                        <h1 className="mp-title">Your Posts</h1>
                        <p className="mp-sub">Everything you have shared with the fellowship</p>
                    </div>
                    <span className="mp-count">
                        {filtered.length} {filtered.length === 1 ? "Post" : "Posts"}
                    </span>
                </div>

                <div className="mp-filters-wrap">
                    <div className="mp-filters">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`mp-pill${activeCategory === category ? " active" : ""}`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="mp-box">
                        <div className="mp-spinner" />
                        <p>Loading your posts...</p>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="mp-box mp-empty">
                        <div style={{ fontSize: 36 }}>🌱</div>
                        <h3>No posts yet</h3>
                        <p>
                            {activeCategory === "All"
                                ? "You haven't shared anything yet. Your posts will appear here."
                                : `You haven't shared any ${activeCategory.toLowerCase()} yet.`}
                        </p>
                        <Link to="/community" className="mp-btn">Go to Community</Link>
                    </div>
                ) : (
                    <div className="mp-posts">
                        {filtered.map((item) => (
                            <article key={`${item.type}-${item.id}`} className="mp-card">
                                <div className="mp-card-top">
                                    <span className="mp-type">
                                        <span>{item.icon}</span>
                                        {item.type}
                                    </span>
                                    <span className="mp-date">{formatDate(item.created_at)}</span>
                                </div>
                                <p className="mp-content">{item.displayContent}</p>
                            </article>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default MyPosts;