"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Building2,
  BedDouble,
  Users,
  Wallet,
  Zap,
  FileText,
  BarChart3,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Properties",
    href: "/properties",
    icon: Building2,
  },
  {
    name: "Rooms",
    href: "/rooms",
    icon: BedDouble,
  },
  {
    name: "Tenants",
    href: "/tenants",
    icon: Users,
  },
  {
    name: "Rent",
    href: "/rent",
    icon: Wallet,
  },
  {
    name: "Electricity",
    href: "/electricity",
    icon: Zap,
  },
  {
    name: "Invoices",
    href: "/invoices",
    icon: FileText,
  },
  {
    name: "Reports",
    href: "/reports",
    icon: BarChart3,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6 shadow-xl">
      <h1 className="text-2xl font-bold mb-8">
        PG Manager Pro
      </h1>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link key={item.name} href={item.href}>
              <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                <Icon size={20} />
                <span>{item.name}</span>
              </div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}