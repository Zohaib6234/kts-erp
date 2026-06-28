"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/analytics")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">
        🚍 Transport ERP Dashboard
      </h1>

      {/* 📊 ANALYTICS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-500">🎟 Total Tickets</p>
          <h2 className="text-2xl font-bold">
            {data?.totalTickets || 0}
          </h2>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-500">🚌 Total Buses</p>
          <h2 className="text-2xl font-bold">
            {data?.totalBuses || 0}
          </h2>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-500">💰 Total Revenue</p>
          <h2 className="text-2xl font-bold">
            {data?.totalRevenue || 0}
          </h2>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-500">📦 Procurement Cost</p>
          <h2 className="text-2xl font-bold">
            {data?.totalProcurementCost || 0}
          </h2>
        </div>

      </div>

      {/* 📁 MODULES SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <Link
          href="/dashboard/buses"
          className="bg-white p-4 rounded shadow"
        >
          🚌 Buses
        </Link>

        <Link
          href="/dashboard/tickets"
          className="bg-white p-4 rounded shadow"
        >
          🎟 Tickets
        </Link>

        <Link
          href="/dashboard/inventory"
          className="bg-white p-4 rounded shadow"
        >
          📦 Inventory
        </Link>

        <Link
          href="/dashboard/maintenance"
          className="bg-white p-4 rounded shadow"
        >
          🔧 Maintenance
        </Link>

        <Link
          href="/dashboard/cash"
          className="bg-white p-4 rounded shadow"
        >
          💰 Cash Collection
        </Link>

        <Link
          href="/dashboard/procurement"
          className="bg-white p-4 rounded shadow"
        >
          📦 Procurement
        </Link>

      </div>

    </div>
  );
}

