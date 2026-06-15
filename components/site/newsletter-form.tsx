"use client"

import { useState, type FormEvent } from "react"

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "done">("idle")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // No mailing-list backend yet — acknowledge locally.
    setStatus("done")
  }

  if (status === "done") {
    return (
      <p aria-live="polite" className="label-caps py-4 text-gold">
        You&rsquo;re on the list. Grace and peace&ensp;✦
      </p>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-xl items-end gap-6 border-b border-input transition-colors duration-300 focus-within:border-gold"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        required
        placeholder="your@email.com"
        autoComplete="email"
        className="w-full bg-transparent py-4 text-lg text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
      />
      <button
        type="submit"
        className="label-caps shrink-0 py-4 text-gold transition-colors duration-300 hover:text-foreground"
      >
        Join&ensp;→
      </button>
    </form>
  )
}
