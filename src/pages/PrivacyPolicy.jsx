import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";

const sections = [
  {
    title: "Information we collect",
    body: (
      <ul className="list-disc space-y-2 pl-5 text-zinc-300">
        <li>
          <span className="font-medium text-white">Contact details you send directly:</span>{" "}
          when you submit the contact form or email{" "}
          <a href="mailto:hello@bynolo.ca" className="text-green-300 underline decoration-green-300/40 underline-offset-4 transition hover:text-green-200">
            hello@bynolo.ca
          </a>
          , we receive your name, email address, subject, and message.
        </li>
        <li>
          <span className="font-medium text-white">Basic server logs:</span>{" "}
          our hosting infrastructure records standard request metadata (such as IP address, browser user agent, requested path, and timestamp) to keep the site reliable and protect against abuse.
        </li>
      </ul>
    ),
  },
  {
    title: "How we use information",
    body: (
      <ul className="list-disc space-y-2 pl-5 text-zinc-300">
        <li>To respond to inquiries, project requests, and support questions.</li>
        <li>To operate, maintain, and secure bynolo.ca and linked byNolo services.</li>
        <li>We do not sell, rent, or trade your personal information to third parties.</li>
      </ul>
    ),
  },
  {
    title: "Cookies & third-party services",
    body: (
      <p className="text-zinc-300">
        This site does not rely on advertising trackers or third-party behavioral ad cookies. Linked services or external platforms (such as GitHub or self-hosted byNolo apps) have their own terms and privacy behavior once you leave this site.
      </p>
    ),
  },
  {
    title: "Data retention & your rights",
    body: (
      <p className="text-zinc-300">
        Messages sent to byNolo are kept only as long as needed for correspondence, project delivery, or legal recordkeeping. You may request access to, correction of, or deletion of personal information you have shared with us at any time.
      </p>
    ),
  },
  {
    title: "Contact",
    body: (
      <p className="text-zinc-300">
        Questions about this policy can be sent to{" "}
        <a href="mailto:hello@bynolo.ca" className="text-green-300 underline decoration-green-300/40 underline-offset-4 transition hover:text-green-200">
          hello@bynolo.ca
        </a>{" "}
        or through the{" "}
        <Link to="/contact" className="text-green-300 underline decoration-green-300/40 underline-offset-4 transition hover:text-green-200">
          contact page
        </Link>
        .
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <PageShell>
      <section className="px-5 pb-20 pt-32 sm:px-8 lg:px-12 lg:pt-40">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-green-300">Legal</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-zinc-400">Last updated: December 13, 2026</p>

          <div className="mt-10 rounded-[2rem] border border-white/10 bg-zinc-950/70 p-6 shadow-2xl shadow-black/25 backdrop-blur sm:p-10">
            <p className="text-base leading-7 text-zinc-300">
              This Privacy Policy explains how <span className="font-medium text-white">byNolo</span> (registered business name:{" "}
              <span className="text-white">BYNOLO</span>), a sole proprietorship registered in Ontario, Canada, handles information collected through{" "}
              <span className="text-white">bynolo.ca</span>.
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
