import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

const categories = [
    "All",
    "Testimonies",
    "Doubts",
    "Prayer Requests",
];

// Each type saves to its own Supabase table
const tableConfig = [
    { table: "testimonies", type: "Testimonies", icon: "🕊️" },
    { table: "doubts", type: "Doubts", icon: "📖" },
    { table: "prayer_requests", type: "Prayer Requests", icon: "🙏" },
];

// Options for the "Post something" dropdown.
// contentColumn = the column in that table that stores the text.
const postTypes = [
    {
        label: "Testimony",
        type: "Testimonies",
        contentColumn: "content"
    },
    {
        label: "Doubt",
        type: "Doubts",
        contentColumn: "question"
    },
    {
        label: "Prayer Request",
        type: "Prayer Requests",
        contentColumn: "content"
    },
];

// Column that stores the author's user id
const USER_COLUMN = "user_id";
const MAX_LENGTH = 2000;

// Page styles (plain CSS, scoped with the "cm-" prefix)
const pageCss = `
@keyframes cmSpin { to { transform: rotate(360deg); } }
@keyframes cmFade { from { opacity: 0; } to { opacity: 1; } }
@keyframes cmPop { from { opacity: 0; transform: translateY(12px) scale(0.98); } to { opacity: 1; transform: none; } }

.cm-page {
    min-height: 100vh;
    background: #FFFDFA;
    color: #3D3529;
    box-sizing: border-box;
}
.cm-page *, .cm-page *::before, .cm-page *::after { box-sizing: border-box; }

.cm-main {
    width: 100%;
    max-width: 1024px;
    margin: 0 auto;
    padding: 40px 32px;
}

/* Welcome banner */
.cm-banner {
    position: relative;
    overflow: hidden;
    margin: 0 0 40px;
    padding: 40px 36px;
    border: 1px solid #E9DFC9;
    border-radius: 24px;
    background: linear-gradient(to right, #F4EDDF, #FAF6EE, #FFFDFA);
}
.cm-banner-inner { position: relative; z-index: 1; max-width: 672px; }
.cm-banner-tag {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 12px; border-radius: 999px;
    background: rgba(255, 255, 255, 0.85);
    color: #987A3F; font-size: 12px; font-weight: 600; letter-spacing: 0.04em;
}
.cm-banner-title {
    margin: 20px 0 0;
    font-size: 30px; font-weight: 700; line-height: 1.25; color: #6E5831;
}
.cm-banner-name { display: block; margin-top: 4px; color: #987A3F; }
.cm-banner-text {
    margin: 16px 0 0; max-width: 576px;
    font-size: 16px; line-height: 1.75; color: #817563;
}
.cm-banner-cross {
    position: absolute; top: -48px; right: -32px;
    font-size: 170px; line-height: 1; opacity: 0.07;
    pointer-events: none; user-select: none;
}

/* Feed heading */
.cm-feed-head { margin: 0 0 24px; }
.cm-feed-head-row {
    display: flex; flex-wrap: wrap; align-items: center;
    justify-content: space-between; gap: 12px;
}
.cm-eyebrow {
    margin: 0 0 4px;
    font-size: 12px; font-weight: 700; letter-spacing: 0.16em;
    text-transform: uppercase; color: #987A3F;
}
.cm-feed-title { margin: 0; font-size: 30px; font-weight: 700; color: #6E5831; }
.cm-feed-sub { margin: 8px 0 0; font-size: 14px; color: #8A806E; }
.cm-count {
    padding: 8px 16px; border-radius: 999px;
    background: #F4EDDF; color: #987A3F;
    font-size: 12px; font-weight: 600;
}

/* Toolbar: filters on the left, post button on the right */
.cm-toolbar {
    display: flex; align-items: flex-start; justify-content: space-between;
    gap: 16px; margin: 0 0 28px;
}

/* Category filters */
.cm-filters-wrap { flex: 1; min-width: 0; padding-bottom: 8px; overflow-x: auto; }
.cm-filters { display: flex; gap: 8px; min-width: max-content; }
.cm-pill {
    padding: 10px 20px; border-radius: 999px;
    border: 1px solid #E9DFC9; background: #fff; color: #6E5831;
    font-family: inherit; font-size: 14px; font-weight: 600;
    cursor: pointer; transition: all 0.2s;
}
.cm-pill:hover { border-color: #987A3F; background: #F8F2E7; }
.cm-pill.active {
    border-color: #987A3F; background: #987A3F; color: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
}

/* Post something button */
.cm-post-btn {
    flex-shrink: 0;
    display: inline-flex; align-items: center; gap: 8px;
    padding: 10px 20px; border-radius: 999px;
    border: none; background: #987A3F; color: #fff;
    font-family: inherit; font-size: 14px; font-weight: 600;
    cursor: pointer; transition: background 0.2s;
    box-shadow: 0 2px 8px rgba(152, 122, 63, 0.3);
}
.cm-post-btn:hover { background: #80652F; }
.cm-post-btn-plus { font-size: 18px; line-height: 1; }

/* Error */
.cm-error {
    margin: 0 0 20px; padding: 16px;
    border: 1px solid #FECACA; border-radius: 12px;
    background: #FEF2F2; color: #B91C1C; font-size: 14px;
}

/* Loading */
.cm-loading {
    padding: 64px 20px; text-align: center;
    border: 1px solid #E9DFC9; border-radius: 16px; background: #fff;
}
.cm-spinner {
    width: 36px; height: 36px; margin: 0 auto 16px;
    border: 4px solid #E9DFC9; border-top-color: #987A3F;
    border-radius: 50%; animation: cmSpin 0.8s linear infinite;
}
.cm-loading-text { margin: 0; font-size: 14px; font-weight: 500; color: #8A806E; }

/* Empty state */
.cm-empty {
    padding: 80px 20px; text-align: center;
    border: 1px dashed #DCCDAF; border-radius: 24px; background: #fff;
}
.cm-empty-icon {
    width: 64px; height: 64px; margin: 0 auto;
    display: flex; align-items: center; justify-content: center;
    border-radius: 50%; background: #F8F2E7; font-size: 30px;
}
.cm-empty-title { margin: 20px 0 0; font-size: 18px; font-weight: 700; color: #6E5831; }
.cm-empty-text {
    margin: 8px auto 0; max-width: 448px;
    font-size: 14px; line-height: 1.7; color: #8A806E;
}
.cm-empty-btn {
    margin-top: 20px; padding: 10px 20px;
    border: none; border-radius: 12px;
    background: #987A3F; color: #fff;
    font-family: inherit; font-size: 14px; font-weight: 600;
    cursor: pointer; transition: background 0.2s;
}
.cm-empty-btn:hover { background: #806638; }

/* Posts */
.cm-posts { display: flex; flex-direction: column; gap: 20px; }
.cm-card {
    padding: 24px;
    border: 1px solid #E9DFC9; border-radius: 16px; background: #fff;
    box-shadow: 0 2px 12px rgba(110, 88, 49, 0.04);
    transition: border-color 0.2s, box-shadow 0.2s;
}
.cm-card:hover {
    border-color: #D6C39E;
    box-shadow: 0 5px 18px rgba(110, 88, 49, 0.08);
}
.cm-card-top {
    display: flex; flex-wrap: wrap; align-items: center;
    justify-content: space-between; gap: 12px; margin: 0 0 16px;
}
.cm-type {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 12px; border-radius: 999px;
    background: #F8F2E7; color: #987A3F;
    font-size: 12px; font-weight: 700;
}
.cm-date { font-size: 12px; color: #A49A88; }
.cm-category {
    margin: 0 0 8px;
    font-size: 12px; font-weight: 600; letter-spacing: 0.05em;
    text-transform: uppercase; color: #987A3F;
}
.cm-content {
    margin: 0; white-space: pre-wrap; overflow-wrap: anywhere;
    font-size: 16px; line-height: 1.75; color: #514635;
}
.cm-card-foot { margin-top: 20px; padding-top: 16px; border-top: 1px solid #F0E9DB; }
.cm-card-foot p { margin: 0; font-size: 12px; color: #A49A88; }

/* Bible verse */
.cm-verse {
    margin-top: 40px; padding: 28px 20px; text-align: center;
    border: 1px solid #E9DFC9; border-radius: 16px; background: #F4EDDF;
}
.cm-verse-text { margin: 0; font-size: 16px; font-style: italic; line-height: 1.6; color: #6E5831; }
.cm-verse-ref {
    margin: 12px 0 0;
    font-size: 12px; font-weight: 700; letter-spacing: 0.05em; color: #987A3F;
}

/* Post modal */
.cm-modal-overlay {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0;
    z-index: 9999;
    display: flex; align-items: center; justify-content: center;
    padding: 16px;
    background: rgba(0, 0, 0, 0.45);
    animation: cmFade 0.2s ease-out;
}
.cm-modal, .cm-modal *, .cm-modal *::before, .cm-modal *::after { box-sizing: border-box; }
.cm-modal {
    width: 100%; max-width: 520px; max-height: 100%;
    overflow-y: auto;
    padding: 28px;
    border: 1px solid #E9DFC9; border-radius: 20px;
    background: #FFFDFA; color: #3D3529;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
    animation: cmPop 0.25s ease-out;
}
.cm-modal-head {
    display: flex; align-items: flex-start; justify-content: space-between;
    gap: 12px; margin-bottom: 20px;
}
.cm-modal-title { margin: 0; font-size: 22px; font-weight: 700; color: #6E5831; }
.cm-modal-sub { margin: 4px 0 0; font-size: 13px; color: #8A806E; }
.cm-modal-close {
    width: 36px; height: 36px; flex-shrink: 0;
    border: none; border-radius: 50%; background: transparent;
    color: #987A3F; font-size: 20px; cursor: pointer;
}
.cm-modal-close:hover { background: #F4EDDF; }
.cm-field { margin-bottom: 18px; }
.cm-label { display: block; margin-bottom: 8px; font-size: 14px; font-weight: 600; color: #625642; }
.cm-select, .cm-textarea {
    width: 100%; padding: 12px 14px;
    border: 1px solid #E9DFC9; border-radius: 12px; background: #fff;
    color: #3D3529; font-family: inherit; font-size: 16px; outline: none;
}
.cm-select { cursor: pointer; }
.cm-textarea { min-height: 150px; resize: vertical; line-height: 1.6; }
.cm-select:focus, .cm-textarea:focus {
    border-color: #987A3F; box-shadow: 0 0 0 3px rgba(152, 122, 63, 0.2);
}
.cm-counter { margin: 6px 0 0; text-align: right; font-size: 12px; color: #A49A88; }
.cm-modal-error {
    margin: 0 0 16px; padding: 12px 14px;
    border: 1px solid #FECACA; border-radius: 12px;
    background: #FEF2F2; color: #B91C1C; font-size: 14px;
}
.cm-modal-actions { display: flex; gap: 12px; }
.cm-btn {
    flex: 1; padding: 12px 0; border-radius: 12px;
    border: 1px solid transparent;
    font-family: inherit; font-size: 16px; font-weight: 600;
    cursor: pointer; transition: background 0.2s;
}
.cm-btn:disabled { opacity: 0.6; cursor: not-allowed; }
.cm-btn-primary { background: #987A3F; color: #fff; }
.cm-btn-primary:hover:not(:disabled) { background: #80652F; }
.cm-btn-outline { background: transparent; color: #6E5831; border-color: #E9DFC9; }
.cm-btn-outline:hover:not(:disabled) { background: #F4EDDF; }

/* Mobile */
@media (max-width: 640px) {
    .cm-main { padding: 28px 16px; }
    .cm-banner { padding: 32px 24px; margin-bottom: 32px; }
    .cm-banner-title { font-size: 24px; }
    .cm-banner-text { font-size: 14px; }
    .cm-feed-title { font-size: 24px; }
    .cm-card { padding: 20px; }
    .cm-content { font-size: 14px; }
    .cm-empty { padding: 56px 20px; }
    .cm-verse-text { font-size: 14px; }
    .cm-toolbar { flex-direction: column-reverse; align-items: stretch; gap: 12px; }
    .cm-post-btn { width: 100%; justify-content: center; }
    .cm-modal { padding: 22px; }
}
`;

function getContent(item) {
    return (
        item.content ||
        item.body ||
        item.post ||
        item.testimony ||
        item.prayer_request ||
        item.question ||
        item.description ||
        item.title ||
        "Community update"
    );
}

function Community() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const requestedCategory = searchParams.get("category");

    const [activeCategory, setActiveCategory] = useState(
        categories.includes(requestedCategory)
            ? requestedCategory
            : "All"
    );

    const [feed, setFeed] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [error, setError] = useState("");

    // "Post something" modal state
    const [postOpen, setPostOpen] = useState(false);
    const [postType, setPostType] = useState(postTypes[0].type);
    const [postText, setPostText] = useState("");
    const [posting, setPosting] = useState(false);
    const [postError, setPostError] = useState("");

    // Sync category filters with URL
    useEffect(() => {
        const category = searchParams.get("category");

        setActiveCategory(
            categories.includes(category) ? category : "All"
        );
    }, [searchParams]);

    // Change category
    const handleCategoryChange = (category) => {
        setActiveCategory(category);

        if (category === "All") {
            setSearchParams({});
        } else {
            setSearchParams({ category });
        }
    };

    // Get authenticated user and community posts
    useEffect(() => {
        let mounted = true;

        const loadCommunity = async () => {
            setLoading(true);

            const {
                data: { session },
                error: authError,
            } = await supabase.auth.getSession();

            if (!mounted) return;

            if (authError || !session) {
                navigate("/login", { replace: true });
                return;
            }

            setUser(session.user);

            const results = await Promise.all(
                tableConfig.map(async (config) => {
                    const { data, error } = await supabase
                        .from(config.table)
                        .select("*")
                        .order("created_at", { ascending: false })
                        .limit(50);

                    if (error) {
                        console.error(
                            `Error loading ${config.table}:`,
                            error
                        );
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

            const allItems = results
                .flat()
                .sort(
                    (a, b) =>
                        new Date(b.created_at || 0) -
                        new Date(a.created_at || 0)
                );

            setFeed(allItems);
            setLoading(false);
        };

        loadCommunity();

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            if (!session) {
                navigate("/login", { replace: true });
            } else {
                setUser(session.user);
            }
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, [navigate]);

    // Close the post modal on Escape
    useEffect(() => {
        if (!postOpen) return;

        const onKeyDown = (e) => {
            if (e.key === "Escape" && !posting) setPostOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);

        return () => window.removeEventListener("keydown", onKeyDown);
    }, [postOpen, posting]);

    // Open / close the post modal
    const openPostModal = () => {
        setPostError("");
        setPostOpen(true);
    };

    const closePostModal = () => {
        if (posting) return;
        setPostOpen(false);
        setPostError("");
    };

    // Submit a new post
    // Submit a new post
    const handleSubmitPost = async (e) => {
        e.preventDefault();

        const text = postText.trim();

        const typeConfig = postTypes.find(
            (t) => t.type === postType
        );

        const tableInfo = tableConfig.find(
            (t) => t.type === postType
        );

        if (!text) {
            setPostError("Please write something before posting.");
            return;
        }

        if (text.length > MAX_LENGTH) {
            setPostError("Your message is too long.");
            return;
        }

        if (!user || !typeConfig || !tableInfo) {
            setPostError("Unable to post right now. Please log in again.");
            return;
        }

        try {
            setPosting(true);
            setPostError("");

            // Build the correct payload for each table
            const payload = {
                user_id: user.id,
                [typeConfig.contentColumn]: text,
            };

            // Add required category for doubts
            if (postType === "Doubts") {
                payload.question = text;
                payload.category = "Christian Living";
            }

            // Explicitly ensure doubts use the question column
            if (postType === "Doubts") {
                payload.question = text;
            }

            console.log("Submitting post:", {
                table: tableInfo.table,
                payload: payload,
            });

            const { data, error: insertError } = await supabase
                .from(tableInfo.table)
                .insert(payload)
                .select()
                .single();

            if (insertError) {
                console.error("Supabase insert error:", insertError);
                throw insertError;
            }

            // Add newly created post to the feed
            const newItem = {
                ...data,
                type: tableInfo.type,
                icon: tableInfo.icon,
                displayContent: getContent(data),
            };

            setFeed((prev) => [newItem, ...prev]);

            // Show the category where the post was created
            handleCategoryChange(tableInfo.type);

            // Reset form
            setPostText("");
            setPostOpen(false);

        } catch (err) {
            console.error("Post submission failed:", err);

            setPostError(
                err.message || "Unable to post. Please try again."
            );

        } finally {
            setPosting(false);
        }
    };

    // Filter feed
    const filteredFeed =
        activeCategory === "All"
            ? feed
            : feed.filter(
                (item) => item.type === activeCategory
            );

    // Get logged-in user's name
    const getDisplayName = () =>
        user?.user_metadata?.display_name ||
        user?.user_metadata?.full_name ||
        user?.email?.split("@")[0] ||
        "Member";

    // Format date
    const formatDate = (date) => {
        if (!date) return "";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    // Post modal (plain JSX, not a component, so the textarea keeps focus)
    const postModal = (
        <div className="cm-modal-overlay" onClick={closePostModal}>
            <div
                className="cm-modal"
                role="dialog"
                aria-label="Post something"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="cm-modal-head">
                    <div>
                        <h3 className="cm-modal-title">Post something</h3>
                        <p className="cm-modal-sub">
                            Share with the One Faith Fellowship community.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="cm-modal-close"
                        onClick={closePostModal}
                        aria-label="Close"
                    >
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmitPost}>
                    <div className="cm-field">
                        <label className="cm-label" htmlFor="cm-post-type">
                            What are you sharing?
                        </label>

                        <select
                            id="cm-post-type"
                            className="cm-select"
                            value={postType}
                            onChange={(e) => setPostType(e.target.value)}
                        >
                            {postTypes.map((t) => (
                                <option key={t.type} value={t.type}>
                                    {t.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="cm-field">
                        <label className="cm-label" htmlFor="cm-post-text">
                            Your message
                        </label>

                        <textarea
                            id="cm-post-text"
                            className="cm-textarea"
                            value={postText}
                            onChange={(e) => setPostText(e.target.value)}
                            maxLength={MAX_LENGTH}
                            placeholder="Write here..."
                            autoFocus
                        />

                        <p className="cm-counter">
                            {postText.length} / {MAX_LENGTH}
                        </p>
                    </div>

                    {postError && (
                        <div className="cm-modal-error">{postError}</div>
                    )}

                    <div className="cm-modal-actions">
                        <button
                            type="button"
                            className="cm-btn cm-btn-outline"
                            onClick={closePostModal}
                            disabled={posting}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="cm-btn cm-btn-primary"
                            disabled={posting}
                        >
                            {posting ? "Posting..." : "Post"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

    return (
        <div className="cm-page">
            <style>{pageCss}</style>

            <main className="cm-main">

                {/* Welcome Banner */}
                <section className="cm-banner">

                    <div className="cm-banner-inner">

                        <span className="cm-banner-tag">
                            🌿 ONE FAITH FELLOWSHIP
                        </span>

                        <h1 className="cm-banner-title">
                            Welcome to the Community,
                            <span className="cm-banner-name">
                                {getDisplayName()}! 🙏
                            </span>
                        </h1>

                        <p className="cm-banner-text">
                            We're glad you're here. Share your faith,
                            discover inspiring testimonies, ask questions
                            and lift one another up through prayer.
                        </p>

                    </div>

                    <div className="cm-banner-cross">
                        ✝
                    </div>

                </section>

                {/* Feed Heading */}
                <section className="cm-feed-head">

                    <div className="cm-feed-head-row">

                        <div>
                            <p className="cm-eyebrow">
                                YOUR FELLOWSHIP
                            </p>

                            <h2 className="cm-feed-title">
                                Community Feed
                            </h2>

                            <p className="cm-feed-sub">
                                Explore what the fellowship is sharing
                            </p>
                        </div>

                        <span className="cm-count">
                            {filteredFeed.length}{" "}
                            {filteredFeed.length === 1 ? "Post" : "Posts"}
                        </span>

                    </div>

                </section>

                {/* Category Filters + Post Button */}
                <div className="cm-toolbar">

                    <div className="cm-filters-wrap">
                        <div className="cm-filters">

                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() =>
                                        handleCategoryChange(category)
                                    }
                                    className={`cm-pill${activeCategory === category ? " active" : ""
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}

                        </div>
                    </div>

                    <button
                        type="button"
                        className="cm-post-btn"
                        onClick={openPostModal}
                    >
                        <span className="cm-post-btn-plus">+</span>
                        Post something
                    </button>

                </div>

                {/* Error Message */}
                {error && (
                    <div className="cm-error">
                        {error}
                    </div>
                )}

                {/* Loading State */}
                {loading ? (

                    <div className="cm-loading">

                        <div className="cm-spinner" />

                        <p className="cm-loading-text">
                            Loading your community...
                        </p>

                    </div>

                ) : filteredFeed.length === 0 ? (

                    /* Empty State */
                    <div className="cm-empty">

                        <div className="cm-empty-icon">
                            🌱
                        </div>

                        <h3 className="cm-empty-title">
                            Nothing here yet
                        </h3>

                        <p className="cm-empty-text">
                            {activeCategory === "All"
                                ? "Your fellowship is just getting started. Be the first to share something meaningful."
                                : `There are no ${activeCategory.toLowerCase()} yet. Check back soon and encourage the fellowship.`}
                        </p>

                        {activeCategory !== "All" && (
                            <button
                                onClick={() =>
                                    handleCategoryChange("All")
                                }
                                className="cm-empty-btn"
                            >
                                Explore All Posts
                            </button>
                        )}

                    </div>

                ) : (

                    /* Community Posts */
                    <div className="cm-posts">

                        {filteredFeed.map((item) => (
                            <article
                                key={`${item.type}-${item.id}`}
                                className="cm-card"
                            >

                                {/* Post Category and Date */}
                                <div className="cm-card-top">

                                    <span className="cm-type">
                                        <span>{item.icon}</span>
                                        {item.type}
                                    </span>

                                    <span className="cm-date">
                                        {formatDate(item.created_at)}
                                    </span>

                                </div>

                                {/* Optional Category */}
                                {item.category && (
                                    <p className="cm-category">
                                        {item.category}
                                    </p>
                                )}

                                {/* Post Content */}
                                <p className="cm-content">
                                    {item.displayContent}
                                </p>

                                {/* Post Footer */}
                                <div className="cm-card-foot">
                                    <p>
                                        Shared with One Faith Fellowship
                                    </p>
                                </div>

                            </article>
                        ))}

                    </div>
                )}

                {/* Bible Verse */}
                <section className="cm-verse">

                    <p className="cm-verse-text">
                        "Therefore encourage one another and build each other up."
                    </p>

                    <p className="cm-verse-ref">
                        1 Thessalonians 5:11
                    </p>

                </section>

            </main>

            {/* Rendered into <body> so it always centers on the screen */}
            {postOpen && createPortal(postModal, document.body)}
        </div>
    );
}

export default Community;