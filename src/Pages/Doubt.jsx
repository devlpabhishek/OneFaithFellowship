
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import SectionLayout from "../Components/SectionLayout";
// import { supabase } from "../lib/supabaseClient";

// function Doubt() {
//     const navigate = useNavigate();

//     const [question, setQuestion] = useState("");
//     const [category, setCategory] = useState("Faith & Christianity");

//     const [questions, setQuestions] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [submitting, setSubmitting] = useState(false);

//     const [message, setMessage] = useState("");
//     const [error, setError] = useState("");
//     const [showLoginPopup, setShowLoginPopup] = useState(false);

//     // Fetch all community questions from Supabase
//     const fetchQuestions = async () => {
//         setLoading(true);
//         setError("");

//         const { data, error } = await supabase
//             .from("doubts")
//             .select("id, question, category, created_at")
//             .order("created_at", { ascending: false });

//         if (error) {
//             console.error("Fetch doubts error:", error);
//             setError("Unable to load community questions.");
//         } else {
//             setQuestions(data || []);
//         }

//         setLoading(false);
//     };

//     useEffect(() => {
//         fetchQuestions();
//     }, []);

//     // Submit question
//    // Submit question
// const handleSubmit = async (e) => {
//     e.preventDefault();

//     const questionText = question.trim();

//     if (!questionText) {
//         setError("Please enter your question.");
//         return;
//     }

//     if (submitting) return;

//     setSubmitting(true);
//     setMessage("");
//     setError("");

//     try {
//         // Check logged-in user
//         const {
//             data: { user },
//             error: authError
//         } = await supabase.auth.getUser();

//         if (authError) throw authError;

//         // Show login popup if user is not logged in
//         if (!user) {
//             setShowLoginPopup(true);
//             return;
//         }

//         // Explicit payload for Supabase
//         const doubtPayload = {
//             user_id: user.id,
//             question: questionText,
//             category: category
//         };

//         // Debug: Verify data before insertion
//         console.log("Doubt payload:", doubtPayload);

//         // Insert question into Supabase
//         const { data, error: insertError } = await supabase
//             .from("doubts")
//             .insert(doubtPayload)
//             .select("id, question, category, created_at")
//             .single();

//         if (insertError) {
//             console.error("Supabase insertion error:", insertError);
//             throw insertError;
//         }

//         console.log("Inserted doubt:", data);

//         setMessage("Your question has been submitted successfully!");
//         setQuestion("");
//         setCategory("Faith & Christianity");

//         // Refresh community questions
//         await fetchQuestions();

//     } catch (err) {
//         console.error("Submit doubt error:", err);

//         setError(
//             err.message || "Something went wrong. Please try again."
//         );
//     } finally {
//         setSubmitting(false);
//     }
// };

//     return (
//         <SectionLayout>

//             <div className="space-y-6">

//                 {/* Header */}
//                 <div>
//                     <p className="text-sm font-semibold text-[#987A3F] mb-2">
//                         ONE FAITH FELLOWSHIP / COMMUNITY
//                     </p>

//                     <h1 className="text-3xl sm:text-4xl font-bold text-[#3D3529]">
//                         Ask a Doubt
//                     </h1>

//                     <p className="text-[#8A806E] mt-2 text-sm sm:text-base">
//                         Have a question about faith, the Bible or Christian
//                         living? Share it with the fellowship.
//                     </p>
//                 </div>

//                 {/* Question Form */}
//                 <div className="bg-white border border-[#E9DFC9] rounded-2xl p-5 sm:p-7 shadow-sm">

//                     <h2 className="text-xl font-bold text-[#3D3529] mb-2">
//                         What's on your mind?
//                     </h2>

//                     <p className="text-sm text-[#8A806E] mb-5">
//                         There is no question too small when it comes to
//                         understanding God's Word.
//                     </p>

//                     {/* Success Message */}
//                     {message && (
//                         <div className="mb-4 p-3 rounded-lg bg-green-50 text-green-700 text-sm">
//                             {message}
//                         </div>
//                     )}

//                     {/* Error Message */}
//                     {error && (
//                         <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm">
//                             {error}
//                         </div>
//                     )}

//                     <form onSubmit={handleSubmit} className="space-y-4">

//                         {/* Category */}
//                         <div>
//                             <label className="block text-sm font-semibold text-[#3D3529] mb-2">
//                                 Select a category
//                             </label>

//                             <select
//                                 value={category}
//                                 onChange={(e) => setCategory(e.target.value)}
//                                 className="w-full border border-[#E9DFC9] rounded-xl p-3 bg-[#FFFDFA] text-[#3D3529] focus:outline-none focus:border-[#987A3F]"
//                             >
//                                 <option>Faith & Christianity</option>
//                                 <option>Bible Study</option>
//                                 <option>Christian Living</option>
//                                 <option>Prayer & Worship</option>
//                                 <option>Relationships & Family</option>
//                                 <option>Other</option>
//                             </select>
//                         </div>

//                         {/* Question */}
//                         <div>
//                             <label className="block text-sm font-semibold text-[#3D3529] mb-2">
//                                 Write your question
//                             </label>

//                             <textarea
//                                 value={question}
//                                 onChange={(e) => {
//                                     setQuestion(e.target.value);
//                                     setMessage("");
//                                     setError("");
//                                 }}
//                                 rows="5"
//                                 maxLength={1000}
//                                 placeholder="Share your question here..."
//                                 className="w-full border border-[#E9DFC9] rounded-xl p-4 bg-[#FFFDFA] text-[#3D3529] placeholder:text-[#B2A894] focus:outline-none focus:border-[#987A3F] resize-none"
//                                 required
//                             />

//                             <p className="text-right text-xs text-[#A49A88] mt-1">
//                                 {question.length}/1000 characters
//                             </p>
//                         </div>

//                         {/* Submit */}
//                         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

//                             <p className="text-xs text-[#8A806E]">
//                                 Ask respectfully. Let's grow together.
//                             </p>

//                             <button
//                                 type="submit"
//                                 disabled={!question.trim() || submitting}
//                                 className="px-6 py-3 rounded-xl bg-[#987A3F] text-white font-semibold hover:bg-[#80652F] transition disabled:opacity-50 disabled:cursor-not-allowed"
//                             >
//                                 {submitting
//                                     ? "Submitting..."
//                                     : "Submit Question →"}
//                             </button>

//                         </div>

//                     </form>
//                 </div>

//                 {/* Community Questions */}
//                 <div>

//                     <div className="mb-4">
//                         <h2 className="text-xl font-bold text-[#3D3529]">
//                             Community Questions
//                         </h2>

//                         <p className="text-sm text-[#8A806E] mt-1">
//                             Learn and grow through shared understanding.
//                         </p>
//                     </div>

//                     {loading ? (
//                         <p className="text-sm text-[#8A806E] py-5">
//                             Loading community questions...
//                         </p>
//                     ) : questions.length === 0 ? (
//                         <div className="bg-white border border-[#E9DFC9] rounded-xl p-6 text-center">
//                             <p className="text-[#6E5831] font-semibold">
//                                 No questions yet.
//                             </p>

//                             <p className="text-sm text-[#8A806E] mt-1">
//                                 Be the first to share a question!
//                             </p>
//                         </div>
//                     ) : (
//                         <div className="space-y-3">

//                             {questions.map((item) => (
//                                 <div
//                                     key={item.id}
//                                     className="bg-white border border-[#E9DFC9] rounded-xl p-5 hover:shadow-sm transition"
//                                 >
//                                     <span className="inline-block text-xs font-semibold text-[#987A3F] bg-[#F4EDDF] px-3 py-1 rounded-full mb-3">
//                                         {item.category}
//                                     </span>

//                                     <h3 className="text-base sm:text-lg font-semibold text-[#3D3529]">
//                                         {item.question}
//                                     </h3>

//                                     <p className="text-xs text-[#8A806E] mt-4">
//                                         Asked on{" "}
//                                         {new Date(
//                                             item.created_at
//                                         ).toLocaleDateString()}
//                                     </p>
//                                 </div>
//                             ))}

//                         </div>
//                     )}

//                 </div>

//             </div>

//             {/* Login Required Popup */}
//             {showLoginPopup && (
//                 <div
//                     className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
//                     onClick={() => setShowLoginPopup(false)}
//                 >

//                     <div
//                         className="relative w-full max-w-md bg-[#FFFDFA] rounded-2xl p-7 shadow-2xl text-center"
//                         onClick={(e) => e.stopPropagation()}
//                     >

//                         {/* Close Button */}
//                         <button
//                             type="button"
//                             onClick={() => setShowLoginPopup(false)}
//                             className="absolute top-4 right-4 text-[#8A806E] hover:text-[#3D3529] text-xl"
//                             aria-label="Close popup"
//                         >
//                             ✕
//                         </button>

//                         <div className="text-4xl mb-4">
//                             🙏
//                         </div>

//                         <h2 className="text-2xl font-bold text-[#3D3529] mb-3">
//                             Join the Conversation
//                         </h2>

//                         <p className="text-sm text-[#8A806E] leading-relaxed mb-6">
//                             Please log in first to ask a doubt or share your
//                             question with the One Faith Fellowship community.
//                         </p>

//                         <div className="space-y-3">

//                             {/* Login */}
//                             <button
//                                 type="button"
//                                 onClick={() =>
//                                     navigate("/login", {
//                                         state: { from: "/ask-doubt" }
//                                     })
//                                 }
//                                 className="w-full py-3 rounded-xl bg-[#987A3F] text-white font-semibold hover:bg-[#80652F] transition"
//                             >
//                                 Log In
//                             </button>

//                             {/* Signup */}
//                             <button
//                                 type="button"
//                                 onClick={() =>
//                                     navigate("/signup", {
//                                         state: { from: "/ask-doubt" }
//                                     })
//                                 }
//                                 className="w-full py-3 rounded-xl border border-[#987A3F] text-[#987A3F] font-semibold hover:bg-[#F4EDDF] transition"
//                             >
//                                 Create an Account
//                             </button>

//                         </div>

//                         <p className="text-xs text-[#A49A88] mt-5">
//                             Growing together in faith, love and prayer.
//                         </p>

//                     </div>
//                 </div>
//             )}

//         </SectionLayout>
//     );
// }

// export default Doubt;
