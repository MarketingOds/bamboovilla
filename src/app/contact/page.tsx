"use client";

import { useState } from "react";
import Image from "next/image";
import { site } from "@/data/site";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = (formData.get("name") as string)?.trim() || "";
    const email = (formData.get("email") as string)?.trim() || "";
    const phone = (formData.get("phone") as string)?.trim() || "";
    const message = (formData.get("message") as string)?.trim() || "";

    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    const whatsappText = [
      "*New enquiry from BambuVilla website*",
      "",
      "*Name:* " + name,
      "*Email:* " + email,
      "*Phone:* " + (phone || "—"),
      "",
      "*Message:*",
      message,
    ].join("\n");

    const url = `https://api.whatsapp.com/send?phone=${site.contact.whatsapp}&text=${encodeURIComponent(whatsappText)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    setStatus("sent");
    form.reset();
  }

  const whatsappUrl = `https://api.whatsapp.com/send?phone=${site.contact.whatsapp}&text=${encodeURIComponent(site.whatsappMessage)}`;

  return (
    <>
      {/* Hero — gradient, no image */}
      <section className="hero-bg relative py-16 sm:py-20 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Contact Us
          </h1>
          <p className="mt-4 text-lg text-white/90">
            Tell us about your project—we’d love to help.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              Get in Touch
            </h2>
            <p className="mt-4 text-muted text-sm sm:text-base">
              Whether you need a bamboo cottage, gazebo, furniture, or custom décor—share your requirements and we’ll get back to you.
            </p>
            <div className="mt-8 space-y-3">
              <p className="font-semibold text-foreground">{site.name}</p>
              <ul className="space-y-2 text-muted text-sm sm:text-base">
                <li>
                  <a href={`tel:${site.contact.phone}`} className="hover:text-primary font-medium">
                    {site.contact.phone}
                  </a>
                </li>
                {site.contact.phoneAlt && (
                  <li>
                    <a href={`tel:${site.contact.phoneAlt}`} className="hover:text-primary font-medium">
                      {site.contact.phoneAlt}
                    </a>
                  </li>
                )}
                <li>
                  <a href={`mailto:${site.contact.email}`} className="hover:text-primary font-medium">
                    {site.contact.email}
                  </a>
                </li>
                <li className="pt-2">
                  <span className="font-medium text-foreground">Address</span><br />
                  {site.contact.address}<br />
                  {site.contact.state}
                </li>
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-semibold text-white hover:bg-[#20bd5a] transition"
              >
                WhatsApp
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-primary text-primary px-5 py-2.5 font-semibold hover:bg-primary hover:text-white transition"
              >
                LinkedIn
              </a>
              <a
                href={site.links.catalogPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-muted text-muted px-5 py-2.5 font-medium hover:bg-surface/60 transition"
              >
                Catalog PDF
              </a>
            </div>
            <div className="mt-10 relative aspect-[16/10] rounded-2xl overflow-hidden shadow-card">
              <Image
                src={site.gallery[3].src}
                alt="BambuVilla furniture and interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-card p-6 sm:p-8 lg:p-10 shadow-card border border-surface/80">
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-2 block w-full rounded-xl border border-surface bg-background px-4 py-3 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-2 block w-full rounded-xl border border-surface bg-background px-4 py-3 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="mt-2 block w-full rounded-xl border border-surface bg-background px-4 py-3 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  placeholder="+91 00000 00000"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-2 block w-full rounded-xl border border-surface bg-background px-4 py-3 text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none"
                  placeholder="Describe your project..."
                />
              </div>
              {status === "sent" && (
                <p className="text-primary font-medium">WhatsApp should open with your message. Tap Send there to reach us. We’ll reply soon!</p>
              )}
              {status === "error" && (
                <p className="text-red-600 text-sm">Something went wrong. Please try again or contact us on WhatsApp or email.</p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-full gradient-btn text-white px-6 py-3.5 font-semibold disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition"
              >
                {status === "sending" ? "Opening WhatsApp…" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
