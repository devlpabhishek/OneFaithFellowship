
import SectionLayout from "../Components/SectionLayout";

const content = {
    "/prayer-requests": {
        title: "Prayer Requests",
        subtitle: "Share your prayer needs and stand together in faith.",
        heading: "Pray for One Another",
        description: "A place to share prayer requests, support others and experience the power of prayer."
    },
    "/topics": {
        title: "Explore Bible Topics",
        subtitle: "Discover God's Word through different topics.",
        heading: "Grow in Biblical Understanding",
        description: "Explore topics about faith, forgiveness, love, salvation, hope and Christian living."
    },
    "/testimonies": {
        title: "Share Your Testimony",
        subtitle: "Share what God has done in your life.",
        heading: "Your Story Can Inspire Someone",
        description: "Encourage the fellowship by sharing your experiences, answered prayers and testimonies."
    }
};

function OtherSections({ type }) {
    const page = content[type];

    return (
        <SectionLayout>
            <div className="space-y-6">

                <div>
                    <p className="text-sm font-semibold text-[#987A3F] mb-2">
                        ONE FAITH FELLOWSHIP / COMMUNITY
                    </p>

                    <h1 className="text-3xl sm:text-4xl font-bold text-[#3D3529]">
                        {page.title}
                    </h1>

                    <p className="mt-2 text-[#8A806E]">
                        {page.subtitle}
                    </p>
                </div>

                <div className="bg-white border border-[#E9DFC9] rounded-2xl p-6 sm:p-10 text-center shadow-sm">

                    <div className="text-5xl mb-5">
                        {type === "/prayer-requests" ? "🙏" :
                         type === "/topics" ? "📖" : "✨"}
                    </div>

                    <h2 className="text-2xl font-bold text-[#3D3529]">
                        {page.heading}
                    </h2>

                    <p className="max-w-lg mx-auto mt-3 text-[#8A806E] leading-relaxed">
                        {page.description}
                    </p>

                </div>

            </div>
        </SectionLayout>
    );
}

export default OtherSections;
