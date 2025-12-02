"use client";
import { useState, useEffect } from "react";
import {
  NeumorphicModal,
  NeumorphicInput,
  NeumorphicButton,
} from "../components";

interface CustomerModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    email: string;
    password?: string;
    role: string;
  }) => void;
  initialData?: { name: string; email: string; role: string };
  loading?: boolean;
}

export default function CustomerModal({
  open,
  onClose,
  onSubmit,
  initialData,
  loading,
}: CustomerModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setEmail(initialData.email);
      setRole(initialData.role);
      setPassword("");
    } else {
      setName("");
      setEmail("");
      setRole("customer");
      setPassword("");
    }
    setError("");
  }, [open, initialData]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || (!initialData && !password)) {
      setError("All fields are required");
      return;
    }
    onSubmit({
      name,
      email,
      password: initialData ? undefined : password,
      role,
    });
  }

  if (!open) return null;

  return (
    <NeumorphicModal
      open={open}
      onClose={onClose}
      title={initialData ? "Edit Customer" : "Add Customer"}
      loading={loading}
    >
      {error && <div className="mb-2 text-red-500 text-center">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <NeumorphicInput
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <NeumorphicInput
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        {!initialData && (
          <div>
            <label className="block mb-1 font-medium">Password</label>
            <NeumorphicInput
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>
        )}
        <div>
          <label className="block mb-1 font-medium">Role</label>
          <select
            className="w-full bg-white shadow-neumorphic-inset rounded-2xl px-4 py-2 border-none outline-none transition focus:shadow-neumorphic"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            disabled={loading}
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <NeumorphicButton type="submit" className="w-full" disabled={loading}>
          {loading
            ? initialData
              ? "Saving..."
              : "Adding..."
            : initialData
            ? "Save Changes"
            : "Add Customer"}
        </NeumorphicButton>
      </form>
    </NeumorphicModal>
  );
}
