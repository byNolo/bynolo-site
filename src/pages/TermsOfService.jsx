import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";

const sections = [
  {
    title: "Acceptance of terms",
    body: (
      <p className="text-zinc-300">
        By accessing or using <span className="text-white">bynolo.ca</span>, you agree to these Terms of Service. If you do not agree with these terms, please do not use this site.
      </p>
    ),
  },
  {
    title: "Use of the site",
    body: (
      <ul className="list-disc space-y-2 pl-5 text-zinc-300">
        <li>You agree to use the site only for lawful purposes.</li>
        <li>You may not attempt to disrupt, overload, scrape abusively, or gain unauthorized access to the site or connected services.</li>
      </ul>
    ),
  },
  {
    title: "Intellectual property",
    body: (
      <p className="text-zinc-300">
        Unless otherwise noted (such as open-source repositories governed by their respective licenses on GitHub), all original copy, branding, visual assets, and code on this site belong to byNolo.
      </p>
    ),
  },
  {
    title: "Client work & separate agreements",
    body: (
      <p className="text-zinc-300">
        Submitting an inquiry or project brief through this website does not create a client relationship or binding contract. Paid engagements, deliverables, timelines, and ownership terms are governed by separate written agreements.
      </p>
    ),
  },
  {
    title: "Disclaimer & limitation of liability",
    body: (
      <p className="text-zinc-300">
        This website and any linked experimental tools are provided &ldquo;as is&rdquo; without warranties of any kind. To the fullest extent permitted by law, byNolo is not liable for any damages arising from your use of, or inability to use, this site.
      </p>
    ),
  },
  {
    title: "Governing law & changes",
    body: (
      <p className="text-zinc-300">
        These terms are governed by the laws of Ontario and the federal laws of Canada applicable there. We may update these terms from time to time by updating the date above. Questions can be sent to{" "}
        <a href="mailto:hello@bynolo.ca" className="text-green-300 underline decoration-green-300/40 underline-offset-4 transition hover:text-green-200">
          hello@bynolo.ca
        </a>{" "}
        or via the{" "}
        <Link to="/contact" className="text-green-300 underline decoration-green-300/40 underline-offset-4 transition hover:text-green-200">
          contact page
        </Link>
        .
      </p>
    ),
  },
];

export default function TermsOfService() {
  return (
    <PageShell>
      <section className="px-5 pb-20 pt-32 sm:px-8 lg:px-12 lg:pt-40">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-green-300">Legal</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Terms of Service</h1>
          <p className="mt-3 text-sm text-zinc-400">Last updated: December 13, 2026</p>

          <div className="mt-10 rounded-[2rem] border border-white/10 bg-zinc-950/70 p-6 shadow-2xl shadow-black/25 backdrop-blur sm:p-10">
            <p className="text-base leading-7 text-zinc-300">
              These terms govern your access to and use of <span className="text-white">bynolo.ca</span>, operated by{" "}
              <span className="font-medium text-white">byNolo</span> (registered business name:{" "}
              <span className="text-white">BYNOLO</span>), a sole proprietorship registered in Ontario, Canada.
            </p>

            <div className="mt-8 divide-y divide-white/10">
              {sections.map((section) => (
                <section key={section.title} className="py-6 first:pt-0 last:pb-0">
                  <h2 className="mb-3 text-xl font-semibold text-white">{section.title}</h2>
                  <div className="text-sm leading-7">{section.body}</div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
