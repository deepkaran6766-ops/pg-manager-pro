"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-8">
        🏠 PG Manager Pro
      </h1>

      <nav className="space-y-3">

        <Link href="/">
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-800">
            📊 Dashboard
          </button>
        </Link>

        <Link href="/properties">
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-800">
            🏢 Properties
          </button>
        </Link>

        <Link href="/rooms">
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-800">
            🛏️ Rooms
          </button>
        </Link>

        <Link href="/tenants">
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-800">
            👥 Tenants
          </button>
        </Link>

        <Link href="/rent">
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-800">
            💰 Rent
          </button>
        </Link>

        <Link href="/electricity">
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-800">
            ⚡ Electricity
          </button>
        </Link>

        <Link href="/invoices">
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-800">
            📄 Invoices
          </button>
        </Link>

        <Link href="/reports">
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-800">
            📈 Reports
          </button>
        </Link>

        <Link href="/settings">
          <button className="w-full text-left p-3 rounded-lg hover:bg-slate-800">
            ⚙️ Settings
          </button>
        </Link>

      </nav>
    </aside>
  );
}