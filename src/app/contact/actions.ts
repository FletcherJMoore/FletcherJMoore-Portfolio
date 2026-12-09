"use server";

import { randomUUID } from "node:crypto";
import { getSettings } from "@/lib/content";
import { contactIdPattern, contactLimits, type ContactFormState } from "@/lib/contact-form";
import prisma from "@/lib/db";

const emailPattern = /^[a-z0-9!#$%&'*+\/=?^_`{|}~.-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;
const success = "Thanks for reaching out. Your message was received.";

export async function submitContact(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  function read(name: string) {
    const value = formData.get(name);
    return typeof value === "string" ? value.trim() : "";
  }

  const id = read("submissionId");
  const name = read("name");
  const email = read("email").toLowerCase();
  const message = read("message");
  const idValid = contactIdPattern.test(id);
  const values = {
    name: name.slice(0, contactLimits.name),
    email: email.slice(0, contactLimits.email),
    message: message.slice(0, contactLimits.message),
  };

  function failure(feedback: string, nextId = idValid ? id : randomUUID()): ContactFormState {
    return { id: nextId, status: "error", feedback, values };
  }

  if (read("website")) {
    return { id: randomUUID(), status: "success", feedback: success };
  }
  if (!idValid || !name || /[\r\n\0]/.test(name) || name.length > contactLimits.name ||
      email.length > contactLimits.email || !emailPattern.test(email) ||
      !message || message.includes("\0") || message.length > contactLimits.message) {
    return failure("Enter a name, a valid email address, and a message of up to 3,000 characters.");
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const sender = process.env.CONTACT_FROM_EMAIL?.trim();

  try {
    const result = await prisma.$transaction(async (tx) => {
      // Serialize the small admission check across instances so parallel submissions honor the limits.
      await tx.$queryRaw`SELECT true FROM pg_advisory_xact_lock(1824793016)`;
      const existing = await tx.contactMessage.findUnique({ where: { id } });
      if (existing) {
        return existing.name === name && existing.email === email && existing.message === message
          ? "duplicate"
          : "conflict";
      }

      const createdAt = { gte: new Date(Date.now() - 60 * 60 * 1000) };
      const total = await tx.contactMessage.count({ where: { createdAt } });
      const fromAddress = await tx.contactMessage.count({ where: { email, createdAt } });
      if (total >= 40 || fromAddress >= 4) return "limited";

      await tx.contactMessage.create({
        data: {
          id, name, email, message,
          notificationStatus: apiKey && sender ? "PENDING" : "NOT_CONFIGURED",
        },
      });
      return "created";
    });

    if (result === "conflict") return failure("Try sending your message again.", randomUUID());
    if (result === "limited") return failure("The form is receiving too many messages. Try again later.");
    if (result === "created" && apiKey && sender) {
      let accepted = false;
      try {
        const { email: recipient } = await getSettings();
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "Idempotency-Key": `portfolio-contact/${id}`,
          },
          body: JSON.stringify({
            from: sender,
            to: [recipient],
            reply_to: email,
            subject: "New portfolio message",
            text: `From: ${name} <${email}>\n\n${message}`,
          }),
          signal: AbortSignal.timeout(5000),
        });
        accepted = response.ok;
      } catch {
        // The submitted message is already available in the inbox.
      }

      try {
        await prisma.contactMessage.update({
          where: { id },
          data: { notificationStatus: accepted ? "ACCEPTED" : "FAILED" },
        });
      } catch {
        // Leave the notification unconfirmed if its result could not be recorded.
        console.error("Could not record contact notification status.");
      }
    }
  } catch {
    return failure("Your message could not be saved. Please try again in a few minutes.");
  }

  return { id: randomUUID(), status: "success", feedback: success };
}
