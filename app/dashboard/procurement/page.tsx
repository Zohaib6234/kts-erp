"use client";

import { useEffect, useState } from "react";

export default function ProcurementPage() {
  const [list, setList] = useState<any[]>([]);

  const [form, setForm] = useState({
    itemName: "",
    category: "",
    quantity: "",
    unit: "",
    supplier: "",
    estimatedCost: "",
    createdBy: "",
    department: "",
  });

  async function loadData() {
    const res = await fetch("/api/procurement");
    const data = await res.json();
    setList(data);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function saveData() {
    const res = await fetch("/api/procurement", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Procurement Request Saved ✅");

      setForm({
        itemName: "",
        category: "",
        quantity: "",
        unit: "",
        supplier: "",
        estimatedCost: "",
        createdBy: "",
        department: "",
      });

      loadData();
    } else {
      alert("Error Saving Data");
    }
  }

  async function deleteData(id: number) {
    const ok = confirm("Are you sure you want to delete this record?");

    if (!ok) return;

    const res = await fetch(`/api/procurement/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("Deleted Successfully ✅");
      loadData();
    } else {
      alert("Delete Failed");
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Procurement Department
      </h1>

      <div className="grid grid-cols-2 gap-3">

        <input
          className="border p-2"
          placeholder="Item Name"
          value={form.itemName}
          onChange={(e) =>
            setForm({ ...form, itemName: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Category"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) =>
            setForm({ ...form, quantity: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Unit"
          value={form.unit}
          onChange={(e) =>
            setForm({ ...form, unit: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Supplier"
          value={form.supplier}
          onChange={(e) =>
            setForm({ ...form, supplier: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Estimated Cost"
          value={form.estimatedCost}
          onChange={(e) =>
            setForm({ ...form, estimatedCost: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Created By"
          value={form.createdBy}
          onChange={(e) =>
            setForm({ ...form, createdBy: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Department"
          value={form.department}
          onChange={(e) =>
            setForm({ ...form, department: e.target.value })
          }
        />

      </div>

      <button
        onClick={saveData}
        className="bg-blue-600 text-white px-5 py-2 mt-5 rounded"
      >
        Save Procurement
      </button>

      <hr className="my-8" />

      <h2 className="text-2xl font-bold mb-4">
        Procurement List
      </h2>

      <table className="w-full border">

        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Item</th>
            <th className="border p-2">Qty</th>
            <th className="border p-2">Supplier</th>
            <th className="border p-2">Cost</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        <tbody>

          {list.map((item) => (
            <tr key={item.id}>
              <td className="border p-2">{item.itemName}</td>
              <td className="border p-2">{item.quantity}</td>
              <td className="border p-2">{item.supplier}</td>
              <td className="border p-2">{item.estimatedCost}</td>
              <td className="border p-2">{item.status}</td>

              <td className="border p-2">
                <button
                  onClick={() => deleteData(item.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}