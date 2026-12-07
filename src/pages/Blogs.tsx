import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BookOpen,
  ArrowRight,
  Sparkles,
  Clock,
  Calendar,
  Search,
  ExternalLink,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/lib/blogs-data";
import { Navbar } from "@/components/common/Navbar";
import { ContactUsSection } from "@/components/common/ContactUsSection";

const Blogs = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.summary.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query)) ||
        post.author.name.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-20">
      {/* Universal Top Navbar with Top-Left Back Button & Home Link */}
      <Navbar backTo="/" backLabel="Back to Home" />

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6 text-center">
        <div className="font-mono-label inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#EEF5FA] border border-[#D6E6F5] shadow-sm text-xs font-semibold text-[#0D4F80] uppercase tracking-wider mb-4 animate-fade-in">
          <BookOpen className="w-3.5 h-3.5 text-[#0D9488]" />
          Research & Articles
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-slate-900 tracking-tight leading-tight max-w-3xl mx-auto">
          Why Career Guidance Matters:{" "}
          <span className="underline underline-offset-4 sm:underline-offset-8 decoration-[#0D9488]/40">
            Insights & Data
          </span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-4 max-w-2xl mx-auto font-normal leading-relaxed">
          Peer-reviewed empirical studies, national surveys, and data-backed analysis on the vital necessity of interest-and-acumen-based career planning.
        </p>
      </section>

      {/* Filter and Search Bar */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-2 pb-6">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#0F2B4A] text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-[#0F2B4A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <Input
              type="text"
              placeholder="Search articles, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 h-9.5 rounded-full border-slate-200 bg-white text-xs font-medium focus:border-[#0D4F80] focus:ring-[#0D4F80]"
            />
          </div>
        </div>
      </section>

      {/* Articles Grid - Wide Format */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        {filteredPosts.map((post) => {
          const isExternal = post.isExternal && post.externalUrl;

          return (
            <Card
              key={post.id}
              className="rounded-3xl border-[1.5px] border-[#CBD5E1] hover:border-[#0D4F80] bg-white p-6 sm:p-8 shadow-card hover:shadow-lg transition-all group"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#0F2B4A] text-white text-[11px] font-semibold uppercase tracking-wider">
                    {post.category}
                  </span>
                  {post.sourceMeta && (
                    <span className="px-3 py-1 rounded-full bg-[#EEF5FA] border border-[#D6E6F5] text-[#0D4F80] text-xs font-semibold">
                      {post.sourceMeta.publisher}
                    </span>
                  )}
                  <div className="flex items-center gap-1 text-xs text-slate-500 font-normal">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </div>
                  <span className="text-slate-300">•</span>
                  <div className="flex items-center gap-1 text-xs text-slate-500 font-normal">
                    <Calendar className="w-3.5 h-3.5" /> {post.publishedDate}
                  </div>
                </div>

                {isExternal ? (
                  <a
                    href={post.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-900 group-hover:text-[#0D4F80] transition-colors leading-snug">
                      {post.title} <ExternalLink className="w-5 h-5 inline ml-1.5 opacity-70" />
                    </h2>
                  </a>
                ) : (
                  <Link to={`/blogs/${post.slug}`}>
                    <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-900 group-hover:text-[#0D4F80] transition-colors leading-snug">
                      {post.title}
                    </h2>
                  </Link>
                )}

                <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                  {post.subtitle}
                </p>

                {/* Research Metrics Callout Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {post.keyStatistics.map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-[#EEF5FA] border border-[#D6E6F5] rounded-2xl p-3.5"
                    >
                      <div className="text-xl sm:text-2xl font-semibold text-[#0F2B4A]">{stat.value}</div>
                      <div className="text-xs font-medium text-slate-700 mt-1 leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed pt-1">
                  {post.summary}
                </p>

                <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#EEF5FA] border border-[#D6E6F5] flex items-center justify-center text-xs font-semibold text-[#0D4F80]">
                      {post.author.avatarInitials}
                    </div>
                    <div className="text-xs">
                      <div className="font-semibold text-slate-900">{post.author.name}</div>
                      <div className="text-slate-500 font-normal">{post.author.role}</div>
                    </div>
                  </div>

                  {isExternal ? (
                    <a
                      href={post.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto bg-[#0F2B4A] text-white hover:bg-[#163B63] rounded-xl font-semibold text-xs sm:text-sm px-6 h-11 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      {post.id.includes("ijnrd")
                        ? "Read Research Paper (PDF)"
                        : `Read on ${post.sourceMeta?.publisher || "Official Source"}`}{" "}
                      <ExternalLink className="w-4 h-4 ml-1 text-[#5EEAD4]" />
                    </a>
                  ) : (
                    <Link to={`/blogs/${post.slug}`}>
                      <button className="w-full sm:w-auto bg-[#0F2B4A] text-white hover:bg-[#163B63] rounded-xl font-semibold text-xs sm:text-sm px-6 h-11 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer transition-colors">
                        Read Full Research Paper <ArrowRight className="w-4 h-4 text-[#5EEAD4]" />
                      </button>
                    </Link>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </section>

      {/* Call to action section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12">
        <Card className="rounded-3xl border border-[#1E3A5F] bg-[#0F2B4A] text-white p-8 sm:p-10 text-center shadow-glow">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-[#5EEAD4] mx-auto mb-4">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
            Apply This Research To Your Own Career
          </h2>
          <p className="text-xs sm:text-sm text-sky-100/80 mt-2 max-w-xl mx-auto leading-relaxed">
            Don't let career decisions happen by chance. Experience our AI-powered analysis to get personalized career matches and step-by-step learning roadmaps.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate("/form")}
              className="bg-white text-[#0F2B4A] hover:bg-slate-100 rounded-full px-6 font-semibold text-xs sm:text-sm h-11 transition-colors cursor-pointer flex items-center justify-center"
            >
              Start Career Analysis
            </button>
            <button
              onClick={() => navigate("/roadmap")}
              className="bg-[#163B63] text-white border border-white/20 hover:bg-[#1E4D7F] rounded-full px-6 font-semibold text-xs sm:text-sm h-11 transition-colors cursor-pointer flex items-center justify-center"
            >
              Build Learning Roadmap
            </button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-200 py-8 px-4 text-xs font-medium text-slate-500 bg-white">
        <div className="max-w-5xl mx-auto space-y-5">
          <ContactUsSection variant="light" />
          <p className="pt-4 border-t border-slate-100 text-center">
            © {new Date().getFullYear()} Wabi Career Guidance · Empowering students through data-driven mentorship
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Blogs;
