import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#050806] px-5 py-8 text-sm text-zinc-400 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <span className="brand-gradient font-semibold">
            byNolo
          </span>{" "}
          &middot; Ontario, Canada. Built, hosted, and maintained with care.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link to="/privacy" className="transition hover:text-green-300">Privacy</Link>
          <Link to="/terms" className="transition hover:text-green-300">Terms</Link>
          <a href="https://github.com/byNolo" target="_blank" rel="noopener noreferrer" className="transition hover:text-green-300">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
