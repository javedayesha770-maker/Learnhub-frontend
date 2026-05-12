import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
  <div className="container mx-auto px-4 py-12">
    <div className="grid gap-8 md:grid-cols-4">
      <div>
        <Link to="/" className="mb-4 flex items-center gap-2">
          <img
            src="/logo.png"
            alt="LearnHub Logo"
            className="h-9 w-9 object-contain"
          />

          <span className="font-display text-xl font-bold">
            LearnHub
          </span>
        </Link>

        <p className="text-sm text-muted-foreground">
          Empowering learners worldwide with free, interactive education.
        </p>
      </div>

      <div>
            <h4 className="mb-4 font-display font-semibold">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/courses" className="hover:text-foreground">Browse Courses</Link></li>
              <li><Link to="/instructors" className="hover:text-foreground">Our Instructors</Link></li>
              <li><Link to="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-display font-semibold">Categories</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/categories/web-development" className="hover:text-foreground cursor-pointer">Web Development</Link></li>
              <li><Link to="/categories/ai-machine-learning" className="hover:text-foreground cursor-pointer">AI & Machine Learning</Link></li>
              <li><Link to="/categories/digital-marketing" className="hover:text-foreground cursor-pointer">Digital Marketing</Link></li>
              <li><Link to="/categories/data-science" className="hover:text-foreground cursor-pointer">Data Science</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-display font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about-us" className="hover:text-foreground cursor-pointer">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-foreground cursor-pointer">Careers</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-foreground cursor-pointer">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="hover:text-foreground cursor-pointer">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          LearnHub. Built for learners everywhere.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
