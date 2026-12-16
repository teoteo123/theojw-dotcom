"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { Card } from "@/components/ds/Card";
import { Badge } from "@/components/ds/Badge";
import { Input } from "@/components/ds/Input";
import { Textarea } from "@/components/ds/Textarea";
import { Toast } from "@/components/ds/Toast";
import { Button } from "@/components/ds/Button";
import { CONTACT } from "@/data/site";

type FormStatus = "idle" | "draft";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

const MAILTO_HREF = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Project enquiry")}`;

function validate(fields: { name: string; email: string; message: string }): FieldErrors {
  const next: FieldErrors = {};
  if (!fields.name.trim()) next.name = "Add your name so I know who I am talking to.";
  if (!fields.email.trim() || !fields.email.includes("@")) next.email = "Enter an email so I can reply.";
  if (!fields.message.trim()) next.message = "A few sentences about what you need is enough.";
  return next;
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate({ name, email, message });
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const subject = encodeURIComponent(`Project enquiry from ${name.trim()}`);
    const body = encodeURIComponent(`Name: ${name.trim()}\nReply to: ${email.trim()}\n\n${message.trim()}`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setStatus("draft");
  };

  return (
    <>
      <section className="wrap hero" style={{ paddingBottom: "var(--space-11)" }}>
        <h1 className="hero__h1">Tell me about your project.</h1>
        <p className="hero__lead">
          What would you like to build or fix? A few sentences about what you do and where you get stuck
          are enough to start. You’ll hear directly from me.
        </p>
      </section>

      <section className="wrap" style={{ paddingBottom: "var(--section-y)" }}>
        <div className="split">
          <div style={{ display: "grid", gap: "var(--space-8)", alignContent: "start" }}>
            <Card padding="md" title="Email me directly" titleAs="h2">
              <p style={{ marginTop: "var(--space-5)", marginBottom: 0 }}>
                Open a draft in your mail app or copy my address into your email service.
              </p>
              <div style={{ marginTop: "var(--space-7)" }}>
                <Button size="lg" variant="secondary" iconLeft="mail" href={MAILTO_HREF} target="_blank" rel="noopener noreferrer">
                  Email me
                </Button>
              </div>
              <div
                style={{
                  marginTop: "var(--space-7)",
                  display: "grid",
                  gap: "var(--space-3)",
                  font: "var(--type-mono-sm)",
                  color: "var(--text-subtle)",
                }}
              >
                <a href={MAILTO_HREF} target="_blank" rel="noopener noreferrer">
                  {CONTACT.email}
                </a>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </Card>

            <Card variant="sunken" padding="md" title="Availability" titleAs="h2">
              <div style={{ marginTop: "var(--space-5)" }}>
                <Badge tone="success" dot>
                  Taking new work
                </Badge>
              </div>
              <p style={{ marginTop: "var(--space-6)", marginBottom: 0, font: "var(--type-body-sm)", color: "var(--text-muted)" }}>
                I’m based in Raleigh, NC, and work remotely. If you have a launch date in mind, include it
                so I can check whether your project fits my schedule.
              </p>
            </Card>
          </div>

          <Card padding="lg" title="Draft your message" titleAs="h2">
            <form noValidate onSubmit={submit} style={{ display: "grid", gap: "var(--space-8)" }}>
              <Input
                label="Name"
                required
                autoComplete="name"
                placeholder="Your name"
                value={name}
                error={errors.name}

                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />
              <Input
                label="Email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                error={errors.email}

                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
              />
              <Textarea
                label="Message"
                required
                rows={6}
                hint="A public link to your site can help. Leave out passwords and customer details."
                placeholder="What are you trying to build or fix?"
                value={message}
                error={errors.message}

                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
              />
              <div style={{ display: "flex", gap: "var(--space-5)", alignItems: "center", flexWrap: "wrap" }}>
                <Button type="submit" size="lg" iconRight="arrow-right">
                  Prepare an email
                </Button>
                <span style={{ font: "var(--type-caption)", color: "var(--text-subtle)" }}>
                  This opens a draft in your mail app. Send it there to reach me.
                </span>
              </div>
            </form>
          </Card>
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="split">
          <h2 className="shead__t">What should you include?</h2>
          <div>
            <p>
              Pick one task you’d like to make easier. Tell me who does it, which tools they use, and
              what you’d like to change. Here’s an example.
            </p>
            <p>
              “We copy orders from Shopify into a spreadsheet every morning. When a customer changes
              an order, the print team sometimes works from the old version. Can we flag those changes
              before anything goes to print?”
            </p>
            <p>
              For a website, tell me what visitors should be able to do and who will update the content.
              You can <Link href="/work">browse past projects</Link> and point to a feature you like.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="split">
          <h2 className="shead__t">What happens after you email?</h2>
          <div>
            <p>
              I’ll tell you where my experience fits and what I need to check. For example, if you want
              to <Link href="/services/api-integrations-automation">connect two tools</Link>, we’ll look
              at what information each one can share.
            </p>
            <p>
              If we decide to work together, we’ll agree in writing on what I’ll build, what it will cost,
              and when you can expect it. You’ll get to review the work as it takes shape.
            </p>
          </div>
        </div>
      </section>

      {status === "draft" ? (
        <div style={{ position: "fixed", right: "var(--space-9)", bottom: "var(--space-9)", zIndex: 70 }}>
          <Toast
            title="Finish in your mail app"
            message="Send the draft to contact me. If your mail app did not open, use the email address on this page."
            onClose={() => setStatus("idle")}
          />
        </div>
      ) : null}
    </>
  );
}
