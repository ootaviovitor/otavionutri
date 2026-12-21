"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function AdminNav() {
  const pathname = usePathname();
  const isSubscribers =
    pathname === "/admin" || pathname.startsWith("/admin/inscritos");

  return (
    <Link
      href="/admin"
      className="admin-nav__link"
      aria-current={isSubscribers ? "page" : undefined}
    >
      Inscritos
    </Link>
  );
}
