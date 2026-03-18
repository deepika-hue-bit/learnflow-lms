import { Link } from "react-router-dom";
import { Star, Users, BookOpen } from "lucide-react";
import type { Course } from "@/data/mockCourses";

const CourseCard = ({ course }: { course: Course }) => {
  return (
    <Link to={`/course/${course.id}`} className="group block">
      <div className="bg-card border border-border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20 hover:-translate-y-1">
        <div className="aspect-video relative overflow-hidden">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          {course.isFree ? (
            <span className="absolute top-3 right-3 bg-success text-success-foreground text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">FREE</span>
          ) : (
            <span className="absolute top-3 right-3 bg-foreground text-background text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">₹{course.price}</span>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-display font-semibold text-sm text-foreground line-clamp-2 leading-snug group-hover:text-primary transition-colors">
            {course.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-1.5">{course.channel}</p>
          <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3 text-warning fill-warning" />
              {course.rating}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {(course.students / 1000).toFixed(1)}k
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="h-3 w-3" />
              {course.lessons.length}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
