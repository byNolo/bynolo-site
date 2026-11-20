import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import NavBar from "./NavBar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

const pageDetails = {
  "/": ["byNolo — Web Development & Independent Projects", "Websites, web apps, and self-hosted tools by Sam, the developer behind byNolo. Explore the projects or get in touch to build something together."],
  "/projects": ["Projects | byNolo", "Explore web apps, shared services, and independent projects built by Sam. See what each project does and explore its code."],
  "/hub": ["App & Service Hub | byNolo", "Find apps, services, and tools byNolo. Check their development status and open them from one place."],
  "/about": ["About Sam | byNolo", "Meet Sam, the developer behind byNolo, and learn about the tools and principles behind his work."],
  "/contact": ["Contact | byNolo", "Get in touch with Sam about a website, web app, automation, or collaboration."],
  "/privacy": ["Privacy Policy | byNolo", "How byNolo handles information when you visit the site or get in touch."],
  "/terms": ["Terms of Service | byNolo", "Terms for using the byNolo website and services."],
};

export default function Layout() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const [title, description] = pageDetails[location.pathname] || ["Page Not Found | byNolo", "This page could not be found. Explore the byNolo projects or return to the homepage."];
    document.title = title;
    for (const [selector, content] of [
      ['meta[name="title"]', title],
      ['meta[name="description"]', description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description],
      ['meta[property="twitter:title"]', title],
      ['meta[property="twitter:description"]', description],
    ]) {
      document.querySelector(selector)?.setAttribute("content", content);
    }
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen bg-[#050806] text-white">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <NavBar />
        <main id="main-content" tabIndex={-1}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={reduceMotion ? false : { opacity: 0, y: 10, filter: "blur(6px)" }}
              animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </>
  );
}
