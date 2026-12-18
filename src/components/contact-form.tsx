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
        <label className="block text-sm text-faint">
          Name
          <input
            name="name"
            required
            maxLength={80}
            autoComplete="name"
            className="mt-2 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-ink outline-none"
          />
        </label>
        <label className="block text-sm text-faint">
          Email
          <input
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            className="mt-2 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-base text-ink outline-none"
          />
        </label>
      </div>
      <label className="mt-4 block text-sm text-faint">
        Message
        <textarea
          name="message"
          required
          minLength={8}
          maxLength={4000}
          rows={5}
          className="mt-2 w-full resize-y rounded-2xl border border-line bg-surface px-4 py-3 text-base text-ink outline-none"
        />
      </label>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="btn-fill inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium disabled:opacity-60"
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
