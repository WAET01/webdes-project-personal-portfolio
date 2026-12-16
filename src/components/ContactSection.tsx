"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !formData.name.trim() ||
      !emailPattern.test(formData.email.trim()) ||
      !formData.message.trim()
    ) {
      setStatus("error");
      return;
    }

    setStatus("sent");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="px-4 sm:px-6 lg:px-8 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900">
            Contact
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Leave a note if you have a question or feedback.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-white p-6 border border-neutral-200/80 space-y-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1">
                Student
              </p>
              <p className="text-sm font-medium text-zinc-900">Tureyev Chingiz</p>
              <p className="text-sm text-zinc-600">2nd year, Computer Science · Kozybayev University</p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1">
                Email
              </p>
              <a
                href="mailto:tureevch@gmail.com"
                className="text-sm text-zinc-800 underline underline-offset-4 hover:text-amber-800"
              >
                tureevch@gmail.com
              </a>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1">
                Links (to be added)
              </p>
              <div className="flex flex-col gap-1 text-sm text-zinc-600">
                <a
                  href="https://github.com/WAET01/webdes-project-personal-portfolio"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-zinc-900 underline underline-offset-4 w-fit"
                >
                  GitHub repository
                </a>
                <a
                  href="https://webdes-project-personal-portfolio.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-zinc-900 underline underline-offset-4 w-fit"
                >
                  Vercel deployment
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl bg-white p-6 border border-neutral-200/80 space-y-4"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-zinc-800 mb-1.5">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Your name"
                className="w-full rounded-lg border border-neutral-300 bg-[#FAF9F6]/60 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-800 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="name@example.com"
                className="w-full rounded-lg border border-neutral-300 bg-[#FAF9F6]/60 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-zinc-800 mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value });
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Write a short message..."
                className="w-full rounded-lg border border-neutral-300 bg-[#FAF9F6]/60 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              Send message
            </button>

            {status === "sent" && (
              <p role="status" className="text-sm text-emerald-700">
                Message recorded locally for this demo form.
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="text-sm text-rose-700">
                Please enter a valid name, email address, and message.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}