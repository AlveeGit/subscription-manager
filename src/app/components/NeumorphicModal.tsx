"use client";
import React from "react";
import NeumorphicCard from "./NeumorphicCard";

interface NeumorphicModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  loading?: boolean;
  children: React.ReactNode;
}

export default function NeumorphicModal({
  open,
  onClose,
  title,
  loading,
  children,
}: NeumorphicModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <NeumorphicCard className="relative w-full max-w-md p-12">
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
          onClick={onClose}
          disabled={loading}
        >
          &times;
        </button>
        {title && (
          <h2 className="text-2xl font-bold mb-6 text-center">{title}</h2>
        )}
        {children}
      </NeumorphicCard>
    </div>
  );
}
