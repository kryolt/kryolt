import { Routes, Route, Link } from "react-router-dom";

/* Layout */
import MainLayout from "./layouts/MainLayout";

/* Main Pages */
import Home from "./pages/Home/Home";
import Services from "./pages/Services/Services";
import Work from "./pages/Work/Work";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Testimonials from "./pages/Testimonials/Testimonials";

/* Project Pages */
import CategoryGallery from "./pages/CategoryGallery/CategoryGallery";
import ProjectDetails from "./pages/ProjectDetails/ProjectDetails";
import Booking from "./pages/Booking/Booking";

/* Blog */
import Blog from "./pages/Blog/Blog";
import BlogDetails from "./pages/Blog/BlogDetails";

/* Careers */
import Careers from "./pages/Careers/Careers";

/* Legal Pages */
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy";
import Terms from "./pages/Terms/Terms";
import CookiePolicy from "./pages/CookiePolicy/CookiePolicy";
import Sitemap from "./pages/Sitemap/Sitemap";

/* Components */
import PagePlaceholder from "./components/PagePlaceholder";
import CookieConsent from "./components/CookieConsent/CookieConsent";

import "./App.css";

/* =====================================
   TEMPORARY PAGES
===================================== */

function NotFound() {
  return (
    <section className="not-found-page" aria-labelledby="not-found-heading">
      <div className="page-container">
        <div className="not-found-card">
          <PagePlaceholder
            eyebrow="404 / NOT FOUND"
            title="This Page Doesn't Exist."
            description="The page you are looking for may have moved or no longer exists."
          />

          <div className="not-found-actions">
            <Link to="/" className="not-found-btn primary">
              Back to Home
            </Link>
            <Link to="/services" className="not-found-btn secondary">
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================
   APPLICATION ROUTES
===================================== */

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          {/* MAIN PAGES */}
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/work" element={<Work />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/testimonials" element={<Testimonials />} />

          {/* BLOG */}
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />

          {/* PROJECTS */}
          <Route path="/work/:categoryId" element={<CategoryGallery />} />
          <Route path="/work/project/:slug" element={<ProjectDetails />} />
          <Route path="/book/:slug" element={<Booking />} />

          {/* CAREERS */}
          <Route path="/careers" element={<Careers />} />

          {/* LEGAL PAGES */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/sitemap" element={<Sitemap />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>

      {/* COOKIE CONSENT */}
      <CookieConsent />
    </>
  );
}