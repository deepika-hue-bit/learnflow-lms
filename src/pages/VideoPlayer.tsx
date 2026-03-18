import { useParams, useNavigate } from "react-router-dom";
import { getCourseById } from "@/data/mockCourses";
import { Play, CheckCircle, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VideoPlayerProps {
  isLoggedIn: boolean;
  enrolledCourses: string[];
}

const VideoPlayer = ({ isLoggedIn, enrolledCourses }: VideoPlayerProps) => {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const navigate = useNavigate();
  const course = getCourseById(courseId || "");

  if (!course) {
    return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Course not found.</div>;
  }

  if (!isLoggedIn || !enrolledCourses.includes(course.id)) {
    navigate(`/course/${course.id}`);
    return null;
  }

  const currentLesson = course.lessons.find(l => l.id === lessonId) || course.lessons[0];
  const currentIndex = course.lessons.findIndex(l => l.id === currentLesson.id);

  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col lg:flex-row">
        {/* Video Player */}
        <div className="lg:w-3/4">
          <div className="aspect-video bg-foreground/5">
            <iframe
              src={`https://www.youtube.com/embed/${currentLesson.videoId}?autoplay=0`}
              title={currentLesson.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="p-5 md:p-6 space-y-4">
            <Button variant="ghost" size="sm" onClick={() => navigate(`/course/${course.id}`)} className="gap-2 text-muted-foreground -ml-2">
              <ChevronLeft className="h-4 w-4" /> Back to course
            </Button>
            <div>
              <h1 className="font-display text-xl md:text-2xl font-bold text-foreground">{currentLesson.title}</h1>
              <p className="text-sm text-muted-foreground mt-1">{course.title} • {course.channel}</p>
            </div>
            <div className="flex gap-2">
              {currentIndex > 0 && (
                <Button variant="outline" size="sm" className="rounded-xl" onClick={() => navigate(`/watch/${course.id}/${course.lessons[currentIndex - 1].id}`)}>
                  Previous
                </Button>
              )}
              {currentIndex < course.lessons.length - 1 && (
                <Button size="sm" className="rounded-xl" onClick={() => navigate(`/watch/${course.id}/${course.lessons[currentIndex + 1].id}`)}>
                  Next Lesson
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Lesson Sidebar */}
        <div className="lg:w-1/4 border-l border-border">
          <div className="p-4 border-b border-border">
            <h2 className="font-display font-semibold text-sm text-foreground">Course Content</h2>
            <p className="text-xs text-muted-foreground mt-0.5">{course.lessons.length} lessons</p>
          </div>
          <div className="overflow-y-auto max-h-[calc(100vh-64px-52px)]">
            {course.lessons.map((lesson, i) => (
              <button
                key={lesson.id}
                onClick={() => navigate(`/watch/${course.id}/${lesson.id}`)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-left border-b border-border transition-all ${
                  lesson.id === currentLesson.id ? "bg-primary/10 border-l-2 border-l-primary" : "hover:bg-accent"
                }`}
              >
                <span className="text-xs text-muted-foreground w-5 text-center font-medium">{i + 1}</span>
                {lesson.id === currentLesson.id ? (
                  <Play className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                ) : (
                  <CheckCircle className="h-3.5 w-3.5 text-muted-foreground/30 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm truncate ${lesson.id === currentLesson.id ? "text-primary font-medium" : "text-foreground"}`}>
                    {lesson.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
