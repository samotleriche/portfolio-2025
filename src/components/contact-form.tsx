"use client";

import { useActionState, useState } from "react";
import { sendContact, type ContactState } from "@/app/contact/actions";

const initialState: ContactState = { status: "idle", message: "" };

export default function ContactForm() {
  const [opened] = useState(() => Date.now());
  const [state, formAction, pending] = useActionState(sendContact, initialState);

  return (
    <form action={formAction} className="mt-8 max-w-xl">
      <input type="hidden" name="opened" value={opened} />
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-ink">
          Name
          <input
            name="name"
            required
            maxLength={80}
            autoComplete="name"
            className="mt-2 w-full border-0 border-b-2 border-ink bg-bg px-0 py-2.5 text-lg text-ink outline-none focus:border-accent"
          />
        </label>
        <label className="block text-sm text-ink">
          Email
          <input
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            className="mt-2 w-full border-0 border-b-2 border-ink bg-bg px-0 py-2.5 text-lg text-ink outline-none focus:border-accent"
          />
        </label>
      </div>
      <label className="mt-4 block text-sm text-ink">
        Message
        <textarea
          name="message"
          required
          minLength={8}
          maxLength={4000}
          rows={5}
          className="mt-2 w-full resize-y border-0 border-b-2 border-ink bg-bg px-0 py-2.5 text-lg text-ink outline-none focus:border-accent"
        />
      </label>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="btn-fill inline-flex items-center px-6 py-3 text-base font-medium disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send"}
        </button>
        <p
          aria-live="polite"
          className={
            state.status === "error" ? "text-sm text-accent" : "text-sm text-muted"
          }
        >
          {state.message}
        </p>
      </div>
    </form>
  );
}
