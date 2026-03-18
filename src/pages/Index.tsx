import { useState } from "react";
import { Search, Sparkles, TrendingUp, Zap, BookOpen, Bot } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import CourseCard from "@/components/CourseCard";
import { courses, categories } from "@/data/mockCourses";

const Index = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search.trim())}`);
    }
  };

  const freeCourses = courses.filter(c => c.isFree);
  const paidCourses = courses.filter(c => !c.isFree);

  const stats = [
    { icon: BookOpen, label: "Courses", value: `${courses.length}+` },
    { icon: Zap, label: "Free Courses", value: `${freeCourses.length}` },
    { icon: Bot, label: "AI Tutor", value: "24/7" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
        <div className="absolute top-20 left-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              AI-Powered Learning Platform
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tight">
              Master Any Skill
              <br />
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Learn Smarter
              </span>
            </h1>
            <p className="mt-6 text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Discover curated courses from top YouTube creators. Get AI-powered help, track your progress, and learn at your own pace.
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSearch}
            className="mt-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search Python, Docker, Machine Learning, AWS..."
                className="w-full pl-14 pr-32 py-4 rounded-2xl border border-border bg-card text-foreground text-base focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 shadow-sm transition-all"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-primary text-primary-foreground rounded-xl font-medium text-sm hover:bg-primary/90 transition-colors shadow-sm">
                Search
              </button>
            </div>
          </motion.form>

          <motion.div
            className="mt-6 flex flex-wrap justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {categories.slice(1).map(cat => (
              <button
                key={cat}
                onClick={() => navigate(`/search?q=${encodeURIComponent(cat)}`)}
                className="px-4 py-1.5 text-xs font-medium rounded-full border border-border bg-card/50 text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all"
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Stats */}
          <div className="mt-14 flex justify-center gap-8 md:gap-16">
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Icon className="h-4 w-4 text-primary" />
                  <span className="font-display text-2xl font-bold text-foreground">{value}</span>
                </div>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended */}
      <section className="container mx-auto px-4 py-14">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-8 w-1 rounded-full bg-primary" />
          <h2 className="font-display text-2xl font-bold text-foreground">Recommended For You</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {courses.slice(0, 4).map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Free Courses */}
      <section className="container mx-auto px-4 py-14">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-8 w-1 rounded-full bg-success" />
          <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
            <Zap className="h-5 w-5 text-success" /> Free Courses
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {freeCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="container mx-auto px-4 py-14">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-8 w-1 rounded-full bg-warning" />
          <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-warning" /> Trending Now
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {paidCourses.slice(0, 8).map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-14">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-background border border-primary/20 p-10 md:p-14 text-center">
          <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
          <Bot className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">Need Help Learning?</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">Our AI Tutor is available 24/7 to answer questions, explain concepts, and create practice quizzes.</p>
          <button onClick={() => navigate("/chat")} className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-sm">
            Chat with AI Tutor
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10 mt-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-foreground">InsightHub</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2026 InsightHub. Built with ❤️ for learners everywhere.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
