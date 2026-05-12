import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import CourseCard from "@/components/CourseCard";
import { useCourses, useStats } from "@/hooks/useApi";
import {
  GraduationCap,
  Brain,
  BarChart3,
  Award,
  Users,
  BookOpen,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Play,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Free Courses",
    description: "Explore hundreds of high-quality courses in technology, marketing, and design — all completely freeLearn at your own pace with flexible, easy-to-follow content designed for real skill growth.Start building your future today with accessible, structured learning anytime, anywhere.",
  },
  {
    icon: Users,
    title: "Expert Faculty",
    description: "Learn directly from industry professionals at Google, Meta, and leading startups.Gain real-world insights and practical knowledge from experts shaping the tech industry.Build job-ready skills through experience-based and modern learning content.",
  },
  {
    icon: Brain,
    title: "Smart Quiz Generator",
    description: "Challenge yourself with interactive quizzes designed to adapt to your learning level.Each quiz adjusts to your progress, making learning more effective and engaging.Strengthen your skills with instant results and guided improvement.",
  },
  {
    icon: BarChart3,
    title: "Performance Tracking",
    description: "Track your learning progress with detailed analytics, streaks, and visual charts.Understand your performance through clear insights and easy-to-read data.Stay motivated by monitoring your consistency and growth over time.",
  },
  {
    icon: Award,
    title: "Certificates",
    description: "Get certified with verified certificates when you complete your courses.Prove your skills with official recognition of your learning progress.Enhance your resume and professional profile with confidence.",
  },
  {
    icon: Sparkles,
    title: "Adaptive Learning",
    description: "Our system automatically adjusts difficulty based on your performance.This ensures a smooth and personalized learning experience for every student.Learn at the right pace and continuously improve your understanding.",
  },
];


const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Index = () => {
  const { data: courses = [] } = useCourses();
  const { data: statsData } = useStats();
  const featuredCourses = courses.slice(0, 4);

  const stats = [
    { value: statsData?.learners !== undefined ? `${statsData.learners > 0 ? statsData.learners : "50K+"}` : "50K+", label: "Active Learners" },
    { value: statsData?.courses !== undefined ? `${statsData.courses > 0 ? statsData.courses : "200+"}` : "200+", label: "Free Courses" },
    { value: statsData?.instructors !== undefined ? `${statsData.instructors > 0 ? statsData.instructors : "50+"}` : "50+", label: "Expert Instructors" },
    { value: statsData?.completionRate !== undefined ? `${statsData.completionRate}%` : "95%", label: "Completion Rate" },
  ];

  const userStr = localStorage.getItem("user");
  let user = null;
  try {
    if (userStr && userStr !== "undefined") {
      user = JSON.parse(userStr);
    }
  } catch(e) {}

  return (
    <main>
      {/* Hero Section */}
    
<section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-b from-background via-background/90 to-background/50">
  <div className="container relative mx-auto px-4">
    <div className="grid items-center gap-12 md:grid-cols-2">

{/* LEFT — TEXT */}
<motion.div
  initial={{ opacity: 0, x: -30 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.7 }}
  className="text-left -mt-10 md:-mt-16"
>
  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-foreground/5 px-4 py-1 text-sm text-foreground">
    <Sparkles className="h-4 w-4" />
    Advanced Learning Platform
  </div>

  <h1 className="mb-4 font-display text-4xl font-bold leading-tight md:text-6xl">
    Learn for Free.
    <br />
    <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
      Upskill with Smart Learning.
    </span>
  </h1>

  <p className="mb-4 text-lg text-foreground/80 md:text-xl">
    Access high-quality free online courses, AI-generated quizzes, and a smart
    learning management system (LMS) designed for students and professionals.
    Track your learning progress, earn certificates, and build career-ready
    skills at your own pace—100% free.
  </p>

  <div className="flex flex-col gap-3 sm:flex-row">
    <Button
      asChild
      size="lg"
      className="bg-primary px-8 font-semibold text-primary-foreground"
    >
      <Link to="/courses">
        Explore Courses
        <ArrowRight className="ml-2 h-4 w-4" />
      </Link>
    </Button>

    {!user && (
      <Button asChild variant="outline" size="lg">
        <Link to="/auth?mode=register">
          <Play className="mr-2 h-4 w-4" />
          Join for Free
        </Link>
      </Button>
    )}
  </div>
</motion.div>

      {/* RIGHT — IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="flex justify-center"
      >
        <img
          src="/hero.png"
          alt="Learning Illustration"
         className="w-full max-w-xl h-[500px] object-contain"
        />
      </motion.div>

    </div>
  </div>
</section>

      {/* Stats */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-10">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-8 md:grid-cols-4"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={item} className="text-center">
                <p className="font-display text-3xl font-bold text-primary md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-background py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">
              Everything You Need to{" "}
              <span className="text-gradient-primary">Succeed</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Our platform combines expert-led content with cutting-edge technology
              to deliver a learning experience that adapts to you.
            </p>
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={item}
                className="group rounded-2xl border border-border glass-panel p-8 shadow-card transition-all hover:shadow-card-hover hover:-translate-y-1"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 font-display text-lg font-bold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="bg-slate-50/50 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <h2 className="mb-3 font-display text-3xl font-bold md:text-4xl">
                Popular Free Courses
              </h2>
              <p className="text-muted-foreground">
                Start learning today with our most popular courses.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/courses">
                View All Courses
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCourses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        </div>
      </section>

    <section className="bg-background py-20">
  <div className="container mx-auto px-4">
    <div className="max-w-4xl mx-auto text-center">
      
      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm text-primary">
        <GraduationCap className="h-4 w-4" />
        Learning Management System
       </div>

      <h2 className="mb-6 font-display text-3xl font-bold md:text-4xl">
        About Our LMS Platform
      </h2>

      <p className="text-lg text-muted-foreground leading-relaxed">
        Our LMS (Learning Management System) is a modern, all-in-one educational platform built to make online learning simple, flexible, and highly effective. 
        It allows students to explore free courses, 
        learn at their own pace, and continuously track their progress with ease.
         Learners can strengthen their skills through an interactive and user-friendly experience designed to support growth and self-paced education.

For instructors, the system provides powerful tools to create and manage courses,
 monitor student engagement, and evaluate performance efficiently. With smart dashboards, real-time analytics, and a fully responsive design,
  this LMS ensures a seamless experience across all devices. It combines simplicity with advanced functionality to deliver an engaging, productive,
   and future-ready learning environment for both students and educators.

      </p>
      </div>

    </div>
</section>

      {/* CTA */}
      <section className="bg-slate-50/50 py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GraduationCap className="mx-auto mb-6 h-12 w-12 text-primary" />
            <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">
              Ready to Start Learning?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
              Join over 50,000 learners who are advancing their careers with free,
              interactive courses.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              {!user && (
                <Button asChild size="lg" className="bg-cta-gradient px-8 font-semibold text-cta-foreground hover:opacity-90">
                  <Link to="/auth?mode=register">Get Started — It's Free</Link>
                </Button>
              )}
              <Button asChild variant="outline" size="lg">
                <Link to="/instructors">Meet Our Instructors</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Index;
