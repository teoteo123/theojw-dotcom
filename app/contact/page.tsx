"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Input } from "@/components/ds/Input";
import { Textarea } from "@/components/ds/Textarea";
import { Button } from "@/components/ds/Button";
import { CONTACT } from "@/data/site";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export default function ContactPage() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [draftRequested, setDraftRequested] = useState(false);

  function clearError(field: keyof FieldErrors) {
    setDraftRequested(false);
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();

    const next: FieldErrors = {};
    if (!name) next.name = "Enter your name.";
    if (!email || form.querySelector('input[type="email"]:invalid')) next.email = "Enter a valid email address.";
    if (!message) next.message = "Describe what you’d like to build or fix.";
    setErrors(next);
    const firstError = Object.keys(next)[0];
    if (firstError) {
      form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }

    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nReply to: ${email}\n\n${message}`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setDraftRequested(true);
  }

  return (
    <div className="wrap page">
      <section className="split">
        <div>
          <h1 className="hero__h1">Tell me about your project</h1>
          <p className="hero__lead">
            I’m based in Raleigh, NC, and work remotely. Tell me what you’d like to build or fix
            and when you need it. You’ll hear directly from me.
          </p>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>

        <form className="contact-form" noValidate onSubmit={prepareDraft}>
          <Input
            label="Name"
            name="name"
            autoComplete="name"
            required
            error={errors.name}
            onChange={() => clearError("name")}
          />
          <Input
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            required
            error={errors.email}
            onChange={() => clearError("email")}
          />
          <Textarea
            label="Message"
            name="message"
            required
            rows={6}
            hint="A public link to your site can help. Leave out passwords and customer details."
            error={errors.message}
            onChange={() => clearError("message")}
          />
          <div>
            <Button type="submit" size="lg">Open email draft</Button>
            <p className="byline" role="status">
              {draftRequested
                ? `If no draft opened, copy your message into an email to ${CONTACT.email}.`
                : "Review and send the draft in your mail app."}
            </p>
          </div>
        </form>
      </section>

      <section className="split section">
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
            You can <Link href="/portfolio">browse my web portfolio</Link> and point to a feature you like.
          </p>
        </div>
      </section>

      <section className="split section">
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
      </section>
    </div>
  );
}
