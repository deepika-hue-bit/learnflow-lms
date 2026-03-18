import { useNavigate } from "react-router-dom";
import { courses } from "@/data/mockCourses";
import { Button } from "@/components/ui/button";
import { BookOpen, Play, Star } from "lucide-react";
import { motion } from "framer-motion";

interface MyCoursesProps {
  enrolledCourses: string[];
}

const MyCourses = ({ enrolledCourses }: MyCoursesProps) => {
  const navigate = useNavigate();
  const enrolled = courses.filter(c => enrolledCourses.includes(c.id));

  if (enrolled.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="h-20 w-20 rounded-2xl bg-muted flex items-center justify-center mb-6">
          <BookOpen className="h-10 w-10 text-muted-foreground/40" />
        </div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">No courses yet</h2>
        <p className="text-sm text-muted-foreground mb-6 text-center max-w-sm">
          Explore our catalog and enroll in your first course to start learning!
        </p>
        <Button onClick={() => navigate("/search")} className="rounded-xl px-8">Browse Courses</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="h-8 w-1 rounded-full bg-primary" />
        <h1 className="font-display text-2xl font-bold text-foreground">My Courses</h1>
        <span className="text-sm text-muted-foreground">({enrolled.length} enrolled)</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {enrolled.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg hover:shadow-primary/5 transition-all"
          >
            <div className="aspect-video overflow-hidden relative group">
              <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                   onClick={() => navigate(`/watch/${course.id}/${course.lessons[0].id}`)}>
                <div className="h-14 w-14 rounded-full bg-primary/90 flex items-center justify-center shadow-lg">
                  <Play className="h-6 w-6 text-primary-foreground ml-1" />
                </div>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-display font-semibold text-sm text-foreground line-clamp-2">{course.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{course.channel}</p>
              <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                <Star className="h-3 w-3 text-warning fill-warning" />
                <span>{course.rating}</span>
                <span>•</span>
                <span>{course.lessons.length} lessons</span>
              </div>
              <Button
                className="w-full mt-4 rounded-xl"
                size="sm"
                onClick={() => navigate(`/watch/${course.id}/${course.lessons[0].id}`)}
              >
                <Play className="h-3.5 w-3.5 mr-2" /> Continue Watching
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MyCourses;
