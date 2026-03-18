import { useParams, useNavigate } from "react-router-dom";
import { getCourseById } from "@/data/mockCourses";
import { Button } from "@/components/ui/button";
import { Play, Lock, Clock, BookOpen, Star, Users, Award } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

interface CourseDetailProps {
  isLoggedIn: boolean;
  enrolledCourses: string[];
  onEnroll: (courseId: string, isFree: boolean) => void;
}

const CourseDetail = ({ isLoggedIn, enrolledCourses, onEnroll }: CourseDetailProps) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const course = getCourseById(id || "");

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Course not found.</p>
      </div>
    );
  }

  const isEnrolled = enrolledCourses.includes(course.id);
  const totalDuration = course.lessons.reduce((acc, l) => {
    const [min] = l.duration.split(":").map(Number);
    return acc + min;
  }, 0);

  const handleEnroll = () => {
    if (!isLoggedIn) {
      toast.error("Please sign in to enroll in courses.");
      navigate("/auth");
      return;
    }
    if (course.isFree) {
      onEnroll(course.id, true);
      toast.success("Enrolled successfully! 🎉");
    } else {
      navigate(`/payment/${course.id}`);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Banner */}
      <div className="relative h-56 md:h-72 overflow-hidden">
        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20" />
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
                {course.category}
              </span>
              {course.isFree ? (
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-success text-success-foreground">FREE</span>
              ) : (
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-foreground text-background">₹{course.price}</span>
              )}
            </div>
            <h1 className="font-display text-2xl md:text-4xl font-bold text-foreground leading-tight">{course.title}</h1>
            <p className="text-sm text-muted-foreground mt-2">{course.channel}</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats */}
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Star className="h-4 w-4 text-warning fill-warning" />
                <span className="font-medium text-foreground">{course.rating}</span> rating
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4" />
                {(course.students / 1000).toFixed(1)}k students
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <BookOpen className="h-4 w-4" />
                {course.lessons.length} lessons
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                ~{totalDuration} min total
              </div>
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-foreground mb-3">About this Course</h2>
              <p className="text-muted-foreground leading-relaxed">{course.description}</p>
            </div>

            {/* What you'll learn */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" /> What You'll Learn
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.lessons.slice(0, 6).map(lesson => (
                  <div key={lesson.id} className="flex items-start gap-2 text-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{lesson.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Lessons */}
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground mb-4">Course Content</h2>
              <div className="space-y-2">
                {course.lessons.map((lesson, i) => (
                  <div
                    key={lesson.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border border-border transition-all ${
                      isEnrolled ? "cursor-pointer hover:bg-accent hover:border-primary/20" : "opacity-60"
                    }`}
                    onClick={() => isEnrolled && navigate(`/watch/${course.id}/${lesson.id}`)}
                  >
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      isEnrolled ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                    }`}>
                      {isEnrolled ? <Play className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{i + 1}. {lesson.title}</p>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">{lesson.duration}</span>
                  </div>
                ))}
              </div>

              {!isEnrolled && (
                <div className="mt-4 p-4 rounded-xl border border-warning/20 bg-warning/5 text-sm text-muted-foreground flex items-center gap-3">
                  <Lock className="h-5 w-5 text-warning flex-shrink-0" />
                  <span>Please enroll to access the course videos.</span>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="sticky top-24 bg-card border border-border rounded-xl p-6 shadow-sm">
              <div className="aspect-video rounded-lg overflow-hidden mb-4">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
              </div>
              <div className="text-center mb-4">
                {course.isFree ? (
                  <p className="text-3xl font-display font-bold text-success">Free</p>
                ) : (
                  <p className="text-3xl font-display font-bold text-foreground">₹{course.price}</p>
                )}
              </div>
              {isEnrolled ? (
                <Button className="w-full h-12 text-base rounded-xl" onClick={() => navigate(`/watch/${course.id}/${course.lessons[0].id}`)}>
                  <Play className="h-4 w-4 mr-2" /> Continue Learning
                </Button>
              ) : (
                <Button className="w-full h-12 text-base rounded-xl" onClick={handleEnroll}>
                  Enroll Now
                </Button>
              )}
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <div className="flex justify-between"><span>Lessons</span><span className="text-foreground font-medium">{course.lessons.length}</span></div>
                <div className="flex justify-between"><span>Duration</span><span className="text-foreground font-medium">~{totalDuration} min</span></div>
                <div className="flex justify-between"><span>Level</span><span className="text-foreground font-medium">All Levels</span></div>
                <div className="flex justify-between"><span>Certificate</span><span className="text-foreground font-medium">Yes</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
