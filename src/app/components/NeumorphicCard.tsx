"use client";
import React from "react";

export default function NeumorphicCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-neumorphic-surface shadow-neumorphic rounded-[2.5rem] p-14 ${className}`}
    >
      {children}
    </div>
  );
}
