
import { useState } from "react";
import SectionLayout from "../Components/SectionLayout";

function Doubt() {
    const [question, setQuestion] = useState("");
    const [category, setCategory] = useState("Faith & Christianity");
    const [submitted, setSubmitted] = useState(false);

    const questions = [
        {
            title: "How can I strengthen my faith during difficult times?",
            category: "Faith",
            answers: 5
        },
        {
            title: "What does the Bible teach us about forgiveness?",
            category: "Bible Study",
            answers: 3
        },
        {
            title: "How should we understand God's plan for our lives?",
            category: "Christian Living",
            answers: 7
        }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!question.trim()) return;

        setSubmitted(true);
        setQuestion("");
    };

    return (
        <SectionLayout>

            <div className="space-y-6">

                {/* Header */}
                <div>
                    <p className="text-sm font-semibold text-[#987A3F] mb-2">
                        ONE FAITH FELLOWSHIP / COMMUNITY
                    </p>

                    <h1 className="text-3xl sm:text-4xl font-bold text-[#3D3529]">
                        Ask a Doubt
                    </h1>

                    <p className="text-[#8A806E] mt-2 text-sm sm:text-base">
                        Have a question about faith, the Bible or Christian
                        living? Share it with the fellowship.
                    </p>
                </div>

                {/* Question Form */}
                <div className="bg-white border border-[#E9DFC9] rounded-2xl p-5 sm:p-7 shadow-sm">

                    <h2 className="text-xl font-bold text-[#3D3529] mb-2">
                        What's on your mind?
                    </h2>

                    <p className="text-sm text-[#8A806E] mb-5">
                        There is no question too small when it comes to
                        understanding God's Word.
                    </p>

                    {submitted && (
                        <div className="mb-4 p-3 rounded-lg bg-[#F4EDDF] text-[#6E5831] text-sm">
                            Your question has been submitted in this demo.
                            Connect a backend to publish it to the community.
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div>
                            <label className="block text-sm font-semibold text-[#3D3529] mb-2">
                                Select a category
                            </label>

                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full border border-[#E9DFC9] rounded-xl p-3 bg-[#FFFDFA] text-[#3D3529] focus:outline-none focus:border-[#987A3F]"
                            >
                                <option>Faith & Christianity</option>
                                <option>Bible Study</option>
                                <option>Christian Living</option>
                                <option>Prayer & Worship</option>
                                <option>Relationships & Family</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#3D3529] mb-2">
                                Write your question
                            </label>

                            <textarea
                                value={question}
                                onChange={(e) => {
                                    setQuestion(e.target.value);
                                    setSubmitted(false);
                                }}
                                rows="5"
                                maxLength={1000}
                                placeholder="Share your question here..."
                                className="w-full border border-[#E9DFC9] rounded-xl p-4 bg-[#FFFDFA] text-[#3D3529] placeholder:text-[#B2A894] focus:outline-none focus:border-[#987A3F] resize-none"
                                required
                            />

                            <p className="text-right text-xs text-[#A49A88] mt-1">
                                {question.length}/1000 characters
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                            <p className="text-xs text-[#8A806E]">
                                Ask respectfully. Let's grow together.
                            </p>

                            <button
                                type="submit"
                                disabled={!question.trim()}
                                className="px-6 py-3 rounded-xl bg-[#987A3F] text-white font-semibold hover:bg-[#80652F] transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Submit Question →
                            </button>

                        </div>

                    </form>
                </div>

                {/* Recent Questions */}
                <div>

                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-xl font-bold text-[#3D3529]">
                                Community Questions
                            </h2>
                            <p className="text-sm text-[#8A806E] mt-1">
                                Learn and grow through shared understanding.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-3">

                        {questions.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white border border-[#E9DFC9] rounded-xl p-5 hover:shadow-sm transition"
                            >
                                <span className="inline-block text-xs font-semibold text-[#987A3F] bg-[#F4EDDF] px-3 py-1 rounded-full mb-3">
                                    {item.category}
                                </span>

                                <h3 className="text-base sm:text-lg font-semibold text-[#3D3529]">
                                    {item.title}
                                </h3>

                                <div className="mt-4 flex items-center justify-between">
                                    <p className="text-xs text-[#8A806E]">
                                        {item.answers} community responses
                                    </p>

                                    <button
                                        type="button"
                                        className="text-sm font-semibold text-[#987A3F] hover:underline"
                                    >
                                        View Discussion →
                                    </button>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>

            </div>

        </SectionLayout>
    );
}

export default Doubt;
