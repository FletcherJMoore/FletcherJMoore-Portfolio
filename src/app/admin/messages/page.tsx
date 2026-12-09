import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/auth";
import Arrow from "@/components/Arrow";
import InboxFilters from "@/components/admin/InboxFilters";
import prisma from "@/lib/db";
import type { ContactMessageStatus, ContactNotificationStatus } from "@/generated/prisma/enums";
import { updateMessageStatus } from "../actions";

export const metadata: Metadata = { title: "Messages" };
export const dynamic = "force-dynamic";

const statuses = { NEW: "New", READ: "Read", ARCHIVED: "Archived" } as const;
const notifications: Record<ContactNotificationStatus, string> = {
  NOT_CONFIGURED: "Email notifications not configured",
  PENDING: "Email notification pending or unconfirmed",
  ACCEPTED: "Email accepted by Resend",
  FAILED: "Email notification not confirmed",
};
const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Chicago",
});
const pageSize = 25;

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  if (!(await isAdmin())) redirect("/admin/login");

  const query = await searchParams;
  const status = Object.hasOwn(statuses, query.status ?? "")
    ? (query.status as ContactMessageStatus)
    : undefined;
  const requestedPage = Number(query.page);
  const page = Number.isInteger(requestedPage) && requestedPage > 0 && requestedPage <= 100_000
    ? requestedPage
    : 1;

  function inboxUrl(filter?: ContactMessageStatus, pageNumber = 1) {
    const params = new URLSearchParams();
    if (filter) params.set("status", filter);
    if (pageNumber > 1) params.set("page", String(pageNumber));
    const search = params.toString();
    return search ? `/admin/messages?${search}` : "/admin/messages";
  }

  const messages = await prisma.contactMessage.findMany({
    where: status ? { status } : undefined,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    skip: (page - 1) * pageSize,
    take: pageSize + 1,
  });

  const filters = [
    { label: "All messages", href: inboxUrl(), active: !status },
    ...Object.entries(statuses).map(([value, label]) => ({
      label,
      href: inboxUrl(value as ContactMessageStatus),
      active: status === value,
    })),
  ];

  return (
    <section aria-labelledby="messages-title">
      <header>
        <h1 id="messages-title" className="admin-title">Messages</h1>
        <p className="body-copy inbox-intro">Inquiries submitted through your contact form.</p>
      </header>

      <InboxFilters filters={filters} />

      {messages.length === 0 ? (
        <p className="inbox-empty body-copy">
          {status ? `No ${statuses[status].toLowerCase()} messages on this page.` : "No messages on this page."}
        </p>
      ) : (
        <ul className="ruled-list">
          {messages.slice(0, pageSize).map((entry) => (
            <li key={entry.id} className="inbox-message">
              <div>
                <h2 className="inbox-sender">{entry.name}</h2>
                <div className="inbox-meta">
                  <time dateTime={entry.createdAt.toISOString()}>{dateFormatter.format(entry.createdAt)}</time>
                  <p className={entry.status === "NEW" ? "inbox-state inbox-state-new" : "inbox-state"}>{statuses[entry.status]}</p>
                  <p>{notifications[entry.notificationStatus]}</p>
                </div>
              </div>
              <div>
                <p className="inbox-body">{entry.message}</p>
                <div className="inbox-actions">
                  <a
                    className="button admin-secondary"
                    href={`mailto:${encodeURIComponent(entry.email).replace("%40", "@")}`}
                  >
                    Reply by email
                    <span className="link-icon"><Arrow /></span>
                  </a>
                  <form action={updateMessageStatus}>
                    <input type="hidden" name="id" value={entry.id} />
                    {entry.status === "NEW" && (
                      <button type="submit" name="status" value="READ" className="text-link">Mark as read</button>
                    )}
                    {entry.status === "READ" && (
                      <button type="submit" name="status" value="NEW" className="text-link">Mark as new</button>
                    )}
                    {entry.status === "ARCHIVED" ? (
                      <button type="submit" name="status" value="READ" className="text-link">Restore to read</button>
                    ) : (
                      <button type="submit" name="status" value="ARCHIVED" className="text-link">Archive</button>
                    )}
                  </form>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {(page > 1 || messages.length > pageSize) && (
        <nav aria-label="Messages pagination" className="inbox-pagination">
          {page > 1 && <Link className="text-link" href={inboxUrl(status, page - 1)}>Previous page</Link>}
          {messages.length > pageSize && <Link className="text-link" href={inboxUrl(status, page + 1)}>Next page</Link>}
        </nav>
      )}
    </section>
  );
}
