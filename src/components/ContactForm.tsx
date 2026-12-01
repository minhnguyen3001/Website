"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { CheckIcon, CopyIcon } from "./icons";

// No backend: the form builds a mailto: link, so the message is sent from the visitor's own mail app.
export function mailtoHref(name: string, message: string) {
  const subject = name.trim() ? `Hello from ${name.trim()}` : "Hello from your website";
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.trim())}`;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return setError("Write a message first, then open it in your email app.");
    setError("");
    window.location.href = mailtoHref(name, message);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(`Copying isn't available in this browser. The address is ${profile.email}.`);
    }
  };

  const field = "w-full rounded-lg border border-rule bg-deep px-4 py-3 text-ink placeholder:text-haze/60 focus:border-sodium focus:outline-none";

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div>
        <label htmlFor="c-name" className="mb-2 block text-sm text-haze">
          Your name
        </label>
        <input id="c-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
      </div>
      <div>
        <label htmlFor="c-msg" className="mb-2 block text-sm text-haze">
          Message
        </label>
        <textarea
          id="c-msg"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={!!error || undefined}
          aria-describedby="c-help"
          className={`${field} resize-y`}
        />
      </div>
      <p id="c-help" className={`text-sm ${error ? "text-sodium" : "text-haze"}`} role={error ? "alert" : undefined}>
        {error || "This opens your email app with the message filled in, addressed to me."}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="rounded-full bg-sodium px-6 py-3 font-medium text-night transition-opacity hover:opacity-90">
          Open in email app
        </button>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-full border border-rule px-5 py-3 text-ink transition-colors hover:border-sodium"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span aria-live="polite">{copied ? "Email copied" : "Copy email address"}</span>
        </button>
      </div>
    </form>
  );
}
