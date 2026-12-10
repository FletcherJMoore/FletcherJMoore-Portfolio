"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/contact/actions";
import { contactLimits, type ContactFormState } from "@/lib/contact-form";

export default function ContactForm({ submissionId }: { submissionId: string }) {
  const initialState: ContactFormState = { id: submissionId, status: "idle" };
  const [state, action, pending] = useActionState(submitContact, initialState, "/contact");

  return (
    <>
      <form key={state.id} action={action} className="contact-form" aria-busy={pending}>
        <input type="hidden" name="submissionId" value={state.id} />
        <div hidden>
          <label htmlFor="contact-website">Leave this field empty</label>
          <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="contact-fields">
          <div>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              required
              readOnly={pending}
              maxLength={contactLimits.name}
              defaultValue={state.values?.name}
              autoComplete="name"
            />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              readOnly={pending}
              maxLength={contactLimits.email}
              defaultValue={state.values?.email}
              autoComplete="email"
            />
          </div>
        </div>
        <div>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            readOnly={pending}
            maxLength={contactLimits.message}
            defaultValue={state.values?.message}
          />
        </div>
        <button type="submit" className="button button-primary" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </button>
      </form>
      <div role="status" className="body-copy mt-3 empty:mt-0">
        {state.feedback}
      </div>
    </>
  );
}
