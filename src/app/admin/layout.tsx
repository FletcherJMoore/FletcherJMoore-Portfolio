import type { Metadata } from "next";
import Link from "next/link";
import { isAdmin } from "@/auth";
import AdminNav from "@/components/admin/AdminNav";
import { logout } from "./actions";
import "./admin.css";

export const metadata: Metadata = { title: "Admin" };
export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authed = await isAdmin();

  if (!authed) return <div className="admin-surface">{children}</div>;

  return (
    <div className="admin-surface site-shell admin-shell">
      <div className="admin-toolbar">
        <Link href="/admin" className="admin-wordmark">Portfolio admin</Link>
        <div className="admin-utilities">
          <Link href="/" className="text-link" target="_blank">View site</Link>
          <form action={logout}>
            <button type="submit" className="button admin-secondary">Log out</button>
          </form>
        </div>
      </div>

      <div className="admin-layout">
        <AdminNav />
        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}
