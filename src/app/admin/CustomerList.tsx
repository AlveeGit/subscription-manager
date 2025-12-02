"use client";
import { useEffect, useState } from "react";
import CustomerModal from "./CustomerModal";
import { NeumorphicCard, NeumorphicButton } from "../components";

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const [editCustomer, setEditCustomer] = useState<any>(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  async function fetchCustomers() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/customers");
      if (!res.ok) throw new Error("Failed to fetch customers");
      const data = await res.json();
      setCustomers(data);
    } catch (err) {
      setError((err as Error).message);
    }
    setLoading(false);
  }

  function handleAdd() {
    setEditCustomer(null);
    setModalOpen(true);
  }

  function handleEdit(customer: any) {
    setEditCustomer(customer);
    setModalOpen(true);
  }

  async function handleDelete(customer: any) {
    if (!window.confirm(`Are you sure you want to delete ${customer.name}?`))
      return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/customers", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: customer._id }),
      });
      if (!res.ok) throw new Error("Failed to delete customer");
      fetchCustomers();
    } catch (err) {
      setError((err as Error).message);
    }
    setLoading(false);
  }

  async function handleModalSubmit(data: {
    name: string;
    email: string;
    password?: string;
    role: string;
  }) {
    setModalLoading(true);
    try {
      let res;
      if (editCustomer) {
        res = await fetch("/api/admin/customers", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editCustomer._id, ...data }),
        });
      } else {
        res = await fetch("/api/admin/customers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
      }
      if (!res.ok) throw new Error("Failed to save customer");
      fetchCustomers();
      setModalOpen(false);
    } catch (err) {
      alert((err as Error).message);
    }
    setModalLoading(false);
  }

  if (loading) return <div>Loading customers...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <NeumorphicCard>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Customers</h2>
        <NeumorphicButton onClick={handleAdd}>Add Customer</NeumorphicButton>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-neumorphic rounded-2xl">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Name</th>
              <th className="py-2 px-4 border-b">Email</th>
              <th className="py-2 px-4 border-b">Role</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer: any) => (
              <tr key={customer._id}>
                <td className="py-2 px-4 border-b">{customer.name}</td>
                <td className="py-2 px-4 border-b">{customer.email}</td>
                <td className="py-2 px-4 border-b">{customer.role}</td>
                <td className="py-2 px-4 border-b">
                  <NeumorphicButton
                    className="text-blue-600 hover:underline mr-2 px-3 py-1"
                    style={{
                      color: "#2563eb",
                      background: "white",
                      boxShadow: "none",
                    }}
                    onClick={() => handleEdit(customer)}
                  >
                    Edit
                  </NeumorphicButton>
                  <NeumorphicButton
                    className="text-red-600 hover:underline px-3 py-1"
                    style={{
                      color: "#dc2626",
                      background: "white",
                      boxShadow: "none",
                    }}
                    onClick={() => handleDelete(customer)}
                  >
                    Delete
                  </NeumorphicButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CustomerModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleModalSubmit}
        initialData={
          editCustomer
            ? {
                name: editCustomer.name,
                email: editCustomer.email,
                role: editCustomer.role,
              }
            : undefined
        }
        loading={modalLoading}
      />
    </NeumorphicCard>
  );
}
