"use client";

import { useEffect, useState } from "react";

export default function BusesPage() {
  const [list, setList] = useState<any[]>([]);

  const [form, setForm] = useState({
    busNumber: "",
    registration: "",
    company: "",
    model: "",
    route: "",
    capacity: "",
    manufactureYear: "",
    status: "ACTIVE",
  });

  async function loadData() {
    const res = await fetch("/api/buses");
    const data = await res.json();
    setList(data);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function saveBus() {
    const res = await fetch("/api/buses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Bus Added Successfully ✅");

      setForm({
        busNumber: "",
        registration: "",
        company: "",
        model: "",
        route: "",
        capacity: "",
        manufactureYear: "",
        status: "ACTIVE",
      });

      loadData();
    } else {
      const data = await res.json();
      alert(data.error || "Failed to add bus");
    }
  }

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        🚌 Bus Management
      </h1>

      <div className="grid grid-cols-2 gap-3">

        <input
          className="border p-2"
          placeholder="Bus Number"
          value={form.busNumber}
          onChange={(e) =>
            setForm({ ...form, busNumber: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Registration Number"
          value={form.registration}
          onChange={(e) =>
            setForm({ ...form, registration: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Company"
          value={form.company}
          onChange={(e) =>
            setForm({ ...form, company: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Model"
          value={form.model}
          onChange={(e) =>
            setForm({ ...form, model: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Route"
          value={form.route}
          onChange={(e) =>
            setForm({ ...form, route: e.target.value })
          }
        />

        <input
          type="number"
          className="border p-2"
          placeholder="Capacity"
          value={form.capacity}
          onChange={(e) =>
            setForm({ ...form, capacity: e.target.value })
          }
        />

        <input
          type="number"
          className="border p-2"
          placeholder="Manufacture Year"
          value={form.manufactureYear}
          onChange={(e) =>
            setForm({
              ...form,
              manufactureYear: e.target.value,
            })
          }
        />

        <select
          className="border p-2"
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <option value="ACTIVE">ACTIVE</option>
          <option value="MAINTENANCE">MAINTENANCE</option>
          <option value="OUT_OF_SERVICE">OUT OF SERVICE</option>
        </select>

      </div>

      <button
        onClick={saveBus}
        className="bg-blue-600 text-white px-5 py-2 mt-5 rounded"
      >
        Save Bus
      </button>

      <hr className="my-8" />

      <h2 className="text-2xl font-bold mb-4">
        Bus List
      </h2>

      <table className="w-full border">

        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Bus No</th>
            <th className="border p-2">Registration</th>
            <th className="border p-2">Company</th>
            <th className="border p-2">Route</th>
            <th className="border p-2">Capacity</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>

        <tbody>

          {list.map((bus) => (
            <tr key={bus.id}>
              <td className="border p-2">{bus.busNumber}</td>
              <td className="border p-2">{bus.registration}</td>
              <td className="border p-2">{bus.company}</td>
              <td className="border p-2">{bus.route}</td>
              <td className="border p-2">{bus.capacity}</td>
              <td className="border p-2">{bus.status}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}