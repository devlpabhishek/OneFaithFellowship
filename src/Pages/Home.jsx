
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

function Home() {
  const navigate = useNavigate();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        console.error("Session check error:", error);
      }

      if (session) {
        navigate("/community", { replace: true });
      } else {
        setCheckingAuth(false);
      }
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;

      if (session) {
        navigate("/community", { replace: true });
      } else {
        setCheckingAuth(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [navigate]);

  const quickActions = [
    {
      icon: "💬",
      title: "Ask a Doubt",
      description:
        "Have questions about faith or the Bible? Ask the community.",
      link: "/ask-doubt",
      button: "Ask a Question",
    },
    {
      icon: "🙏",
      title: "Prayer Requests",
      description: "Share your prayer needs and pray for others.",
      link: "/prayer-requests",
      button: "View Requests",
    },
    {
      icon: "📖",
      title: "Explore Bible Topics",
      description:
        "Discover discussions about scripture, faith and Christian living.",
      link: "/topics",
      button: "Explore Topics",
    },
    {
      icon: "🕊️",
      title: "Share Your Testimony",
      description:
        "Share how God has worked in your life and encourage others.",
      link: "/testimonies",
      button: "Share Story",
    },
  ];

  // Show loading while checking authentication
  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFDFA]">
        <div className="text-center">
          <div className="text-4xl mb-4">🙏</div>
          <p className="text-[#987A3F] font-semibold">
            Loading One Faith Fellowship...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDFA] text-[#3D3529]">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">

          {/* Main Content */}
          <div className="lg:col-span-2 text-center lg:text-center">

            <span className="inline-block px-5 py-2 rounded-full bg-[#F4EDDF] text-[#987A3F] text-sm font-semibold mb-7">
              ✨ A Community Rooted in Faith
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#6E5831]">
              Growing Together
              <br />
              <span className="text-[#B69A60]">
                In Faith & Love
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#817766] leading-8 mt-7">
              Welcome to One Faith Fellowship, a place where believers come
              together to share their thoughts, ask questions, find encouragement
              and grow spiritually. Share your journey, support one another
              through prayer and strengthen your relationship with God.
            </p>

            {/* Main Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mt-9">

              <Link
                to="/signup"
                className="px-7 py-3.5 bg-[#987A3F] text-white font-semibold rounded-xl hover:bg-[#80652F] transition shadow-md"
              >
                Join Our Community
              </Link>

              <Link
                to="/login"
                className="px-7 py-3.5 border border-[#987A3F] text-[#987A3F] font-semibold rounded-xl hover:bg-[#F4EDDF] transition"
              >
                Explore Fellowship
              </Link>

            </div>

            {/* Bible Verse */}
            <div className="max-w-xl mx-auto mt-12 px-6 py-6 border-l-4 border-[#B69A60] bg-[#FAF6ED] rounded-r-xl text-left">

              <p className="text-[#6E5831] italic leading-7">
                "For where two or three gather in my name, there am I with them."
              </p>

              <p className="text-sm font-semibold text-[#987A3F] mt-3">
                Matthew 18:20
              </p>

            </div>

          </div>

          {/* Right Sidebar - Quick Actions */}
          <aside className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">

            <div className="mb-1">
              <h2 className="text-2xl font-bold text-[#6E5831]">
                Explore Fellowship
              </h2>

              <p className="text-sm text-[#8A806E] mt-1">
                Find your place in our community.
              </p>
            </div>

            {quickActions.map((item, index) => (

              <div
                key={index}
                className="group bg-white border border-[#E9DFC9] rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-[#B69A60] transition duration-300"
              >

                <div className="flex items-start gap-4">

                  <div className="w-12 h-12 shrink-0 rounded-xl bg-[#F4EDDF] flex items-center justify-center text-2xl group-hover:bg-[#E9DFC9] transition">
                    {item.icon}
                  </div>

                  <div className="flex-1">

                    <h3 className="font-bold text-[#6E5831] text-lg">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#8A806E] leading-6 mt-1">
                      {item.description}
                    </p>

                    <Link
                      to={item.link}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#987A3F] mt-3 hover:underline"
                    >
                      {item.button}
                      <span>→</span>
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </aside>

        </div>

      </section>

      {/* Community Introduction */}
      <section className="bg-[#F8F4EB] border-y border-[#E9DFC9]">

        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">

          <div className="text-center max-w-3xl mx-auto">

            <span className="text-sm font-semibold uppercase tracking-widest text-[#987A3F]">
              Our Purpose
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#6E5831] mt-4">
              Faith Is Stronger When We Grow Together
            </h2>

            <p className="text-[#817766] leading-8 mt-5">
              Everyone has a story, a question or a prayer. One Faith Fellowship
              is a welcoming space where you can express yourself, learn from
              others and encourage fellow believers. Let us build a community
              where faith, kindness and understanding bring us closer together.
            </p>

          </div>

          {/* Three Community Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

            <div className="bg-white p-7 rounded-2xl border border-[#E9DFC9] text-center">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-bold text-[#6E5831]">
                Encourage One Another
              </h3>
              <p className="text-[#817766] text-sm leading-7 mt-3">
                Share kindness, wisdom and words that strengthen someone's faith.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-[#E9DFC9] text-center">
              <div className="text-4xl mb-4">🙏</div>
              <h3 className="text-xl font-bold text-[#6E5831]">
                Pray Together
              </h3>
              <p className="text-[#817766] text-sm leading-7 mt-3">
                Support one another in prayer through every season of life.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-[#E9DFC9] text-center">
              <div className="text-4xl mb-4">📖</div>
              <h3 className="text-xl font-bold text-[#6E5831]">
                Grow in God's Word
              </h3>
              <p className="text-[#817766] text-sm leading-7 mt-3">
                Learn, discuss scripture and deepen your understanding of the Bible.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Closing Section */}
      <section className="max-w-5xl mx-auto px-5 py-16 text-center">

        <h2 className="text-3xl sm:text-4xl font-bold text-[#6E5831]">
          You Are Not Alone in Your Faith Journey
        </h2>

        <p className="text-[#817766] mt-5 leading-7 max-w-2xl mx-auto">
          Come as you are. Share your thoughts, ask your questions and
          become part of a fellowship that believes in growing together.
        </p>

        <Link
          to="/signup"
          className="inline-block mt-8 px-8 py-3.5 bg-[#987A3F] text-white font-semibold rounded-xl hover:bg-[#80652F] transition shadow-md"
        >
          Become a Member
        </Link>

      </section>

    </div>
  );
}

export default Home;
