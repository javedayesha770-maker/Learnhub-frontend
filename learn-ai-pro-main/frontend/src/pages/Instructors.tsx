import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useCourses, useInstructors } from "@/hooks/useApi";
import { Star, Users, BookOpen, ExternalLink } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Instructors = () => {
  const { data: courses = [], error: coursesError } = useCourses();
  const {
    data: instructors = [],
    isLoading,
    error: instructorsError,
  } = useInstructors();

  if (isLoading) {
    return (
      <main className="bg-background py-12">
        <div className="container mx-auto px-4 text-center py-20">
          <p className="text-lg text-muted-foreground">
            Loading instructors...
          </p>
        </div>
      </main>
    );
  }

  if (coursesError || instructorsError) {
    return (
      <main className="bg-background py-12">
        <div className="container mx-auto px-4 text-center py-20">
          <p className="text-lg text-destructive">
            Failed to load data from the server. Please try again later.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main
      className="relative py-12 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/instructors-bg.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Page Content */}
      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-14 text-white"
        >
          <h1 className="mb-3 font-display text-3xl font-bold md:text-4xl">
            Meet Our Expert Faculty
          </h1>
          <p className="max-w-2xl text-white/80">
            Learn directly from experienced industry professionals who bring real-world knowledge, practical insights, 
            and hands-on expertise into every lesson. Our instructors have worked with top leading companies and understand exactly what skills are in demand in today’s market.
             They have trained thousands of students worldwide, helping them gain confidence, build strong portfolios,
              and successfully start or grow their careers with practical, job-ready skills.


          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid max-w-[900px] gap-8 md:grid-cols-2"
        >
          {instructors.map((instructor) => {
            const instructorCourses = courses.filter(
              (c) => c.instructorId === instructor.id
            );

            return (
              <motion.div
                key={instructor.id}
                variants={item}
                className="overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all hover:shadow-card-hover"
              >
                <div className="bg-hero-gradient p-6 pb-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-black/10 font-display text-2xl font-bold text-black">
                        {instructor.name.charAt(0)}
                    </div>
                    <div>
                      <h2 className="font-display text-xl text-black">
                        {instructor.name}
                      </h2>
                      <p className="text-sm text-black">
                        {instructor.title}
                      </p>
                      <div className="mt-2 flex items-center gap-4 text-black">
                        <span className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-cta text-cta" />
                          {instructor.rating}
                        </span>
                        <span className="flex items-center gap-1 text-black">
  <                       Users className="h-3.5 w-3.5 text-black" />
                           {(instructor.students / 1000).toFixed(1)}k students
                        </span>
                        <span className="flex items-center gap-1 text-black">
                          <BookOpen className="h-3.5 w-3.5" />
                          {instructor.coursesTaught} courses
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {instructor.bio}
                  </p>

                  <div className="mb-4">
                    <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Skills & Expertise
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {instructor.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {instructorCourses.length > 0 && (
                    <div>
                      <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Courses
                      </p>
                      <div className="space-y-2">
                        {instructorCourses.map((course) => (
                          <a
                            key={course.id}
                            href={`/courses/${course.id}`}
                            className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2 text-sm transition-colors hover:bg-secondary"
                          >
                            <span className="font-medium">{course.title}</span>
                            <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </main>
  );
};

export default Instructors;
