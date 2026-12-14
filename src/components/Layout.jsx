import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import NavBar from "./NavBar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

const pageDetails = {
  "/": ["byNolo — Web Development, Apps & Self-Hosted Systems", "byNolo is an independent web development studio in Ontario, Canada, building websites, web apps, and self-hosted software. Explore our products or start a build."],
  "/projects": ["Work & Projects | byNolo", "Web apps, shared services, and independent software built by byNolo. Explore what each project does and inspect the stack."],
  "/hub": ["Products & Hub | byNolo", "Live apps, services, and self-hosted tools operated by byNolo. Check current status and launch them from one place."],
  "/about": ["About byNolo & Founder | byNolo", "Learn about byNolo—an Ontario-based solo software studio—and meet Sam, the founder and developer behind the work."],
  "/contact": ["Contact | byNolo", "Start a project or get in touch with byNolo for websites, web apps, APIs, and self-hosted systems."],
  "/privacy": ["Privacy Policy | byNolo", "How byNolo handles information collected through bynolo.ca."],
  "/terms": ["Terms of Service | byNolo", "Terms governing access to and use of bynolo.ca, operated by byNolo."],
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
