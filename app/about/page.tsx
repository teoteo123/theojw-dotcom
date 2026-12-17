import type { Metadata } from "next";
import Link from "next/link";
import { PageSchema } from "@/components/site/PageSchema";
import { EXPERIENCE } from "@/data/projects";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta({
  title: "About me",
  description:
    "Meet Theo Wallace, a Raleigh-based freelance software engineer and Virginia Tech graduate. Explore client web work, P.S., and cloud engineering experience.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageSchema name="About Theo Wallace" path="/about" type="ProfilePage" />
      <div className="wrap page">
        <section className="split">
          <h1 className="hero__h1">About me</h1>
          <div>
            <p className="hero__lead">
              I’m Theo Wallace, a software engineer in Raleigh, North Carolina. I graduated from
              Virginia Tech in 2026 with a degree in computer science. I work remotely on freelance projects
              in the evenings and on weekends.
            </p>
            <p>
              I started building payment software in high school with <Link href="/work#quikmint">Quikmint</Link>.
              A few years later, I started a greeting card business called <Link href="/work#ps">P.S.</Link>
              {" "}and got to see what happens after checkout.
            </p>
            <p>
              Each customer’s message had to make it from the card editor to the right print file.
              I built the tools that connected those steps.
            </p>
            <p>
              My <Link href="/portfolio">freelance web work</Link> includes a tour booking site for
              Chicora Tours, a photography portfolio for The Offering, and an online gallery for
              artist Jack Nelson.
            </p>
          </div>
        </section>

        <section className="split section">
          <h2 className="shead__t">Experience</h2>
          <div className="entries">
            {EXPERIENCE.map((job) => (
              <article key={job.company}>
                <h3>{job.company}</h3>
                <p className="byline">{job.role} · {job.period} · {job.location}</p>
                <p>{job.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="split section">
          <h2 className="shead__t">Working with me</h2>
          <div>
            <p>
              You work directly with me from the first conversation through launch. We’ll put the
              scope, timeline, and price in writing. If your plans change, we’ll discuss the cost
              before I take on more work.
            </p>
            <p>
              I typically work with React, TypeScript, and Python. If you already use tools like
              Shopify, I’ll check how we can connect to them before suggesting new software.
            </p>
            <p>
              You own the code and have access to the accounts it runs on. I’ll walk you through
              how to maintain it and explain any ongoing costs.
            </p>
            <Link href="/contact">Tell me about your project</Link>
          </div>
        </section>
      </div>
    </>
  );
}
