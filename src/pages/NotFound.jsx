import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";
import { ButtonLink, Pill } from "../components/ui";

const quickLinks = [
  { to: "/projects", label: "Projects" },
  { to: "/hub", label: "Hub" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function NotFound() {
  const reduceMotion = useReducedMotion();

  return (
    <PageShell>
      <section className="flex min-h-[calc(100vh-5.5rem)] items-center px-5 pb-20 pt-32 sm:px-8 lg:px-12 lg:pt-40">
        <div className="mx-auto w-full max-w-3xl">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="rounded-[2rem] border border-white/10 bg-zinc-950/70 p-8 text-center shadow-2xl shadow-black/30 backdrop-blur sm:p-12"
          >
            <Pill tone="live">404 &middot; Not found</Pill>

            <h1 className="brand-gradient mt-6 text-7xl font-semibold tracking-tight sm:text-8xl">404</h1>
            <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">This page doesn&apos;t exist.</h2>
            <p className="mx-auto mt-3 max-w-md text-base leading-7 text-zinc-400">
              The link may be outdated or the route was moved. Head back home or jump straight to another section below.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink to="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Return home
              </ButtonLink>
              <ButtonLink to="/projects" variant="secondary">
                See the work <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <div className="flex flex-wrap justify-center gap-5 text-sm">
                {quickLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="text-zinc-400 transition hover:text-green-300"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
