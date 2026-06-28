"use client";

import { useEffect, useState } from "react";

export default function DriversPage() {
  const [list, setList] = useState<any[]>([]);

  const [form, setForm] = useState({
    name: "",
    fatherName: "",
    cnic: "",
    licenseNumber: "",
    phone: "",
    address: "",
    joiningDate: "",
    salary: "",
    status: "ACTIVE",
  });

  async function loadData() {
    const res = await fetch("/api/drivers");
    const data = await res.json();
    setList(data);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function saveDriver() {
    const res = await fetch("/api/drivers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Driver Added Successfully ✅");

      setForm({
        name: "",
        fatherName: "",
        cnic: "",
        licenseNumber: "",
        phone: "",
        address: "",
        joiningDate: "",
        salary: "",
        status: "ACTIVE",
      });

      loadData();
    } else {
      const data = await res.json();
      alert(data.error || "Failed to add driver");
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        👨‍✈️ Driver Management
      </h1>

      <div className="grid grid-cols-2 gap-3">

        <input
          className="border p-2"
          placeholder="Driver Name"
          value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})}
        />

        <input
          className="border p-2"
          placeholder="Father Name"
          value={form.fatherName}
          onChange={(e)=>setForm({...form,fatherName:e.target.value})}
        />

        <input
          className="border p-2"
          placeholder="CNIC"
          value={form.cnic}
          onChange={(e)=>setForm({...form,cnic:e.target.value})}
        />

        <input
          className="border p-2"
          placeholder="License Number"
          value={form.licenseNumber}
          onChange={(e)=>setForm({...form,licenseNumber:e.target.value})}
        />

        <input
          className="border p-2"
          placeholder="Phone"
          value={form.phone}
          onChange={(e)=>setForm({...form,phone:e.target.value})}
        />

        <input
          className="border p-2"
          placeholder="Address"
          value={form.address}
          onChange={(e)=>setForm({...form,address:e.target.value})}
        />

        <input
          type="date"
          className="border p-2"
          value={form.joiningDate}
          onChange={(e)=>setForm({...form,joiningDate:e.target.value})}
        />

        <input
          type="number"
          className="border p-2"
          placeholder="Salary"
          value={form.salary}
          onChange={(e)=>setForm({...form,salary:e.target.value})}
        />

        <select
          className="border p-2"
          value={form.status}
          onChange={(e)=>setForm({...form,status:e.target.value})}
        >
          <option value="ACTIVE">ACTIVE</option>
          <option value="INACTIVE">INACTIVE</option>
        </select>

      </div>

      <button
        onClick={saveDriver}
        className="bg-blue-600 text-white px-5 py-2 mt-5 rounded"
      >
        Save Driver
      </button>

      <hr className="my-8"/>

      <h2 className="text-2xl font-bold mb-4">
        Driver List
      </h2>

      <table className="w-full border">

        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">CNIC</th>
            <th className="border p-2">License</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Salary</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>

        <tbody>

          {list.map((driver) => (
            <tr key={driver.id}>
              <td className="border p-2">{driver.name}</td>
              <td className="border p-2">{driver.cnic}</td>
              <td className="border p-2">{driver.licenseNumber}</td>
              <td className="border p-2">{driver.phone}</td>
              <td className="border p-2">{driver.salary}</td>
              <td className="border p-2">{driver.status}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}