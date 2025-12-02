"use client";
import React from "react";

interface NeumorphicInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export default function NeumorphicInput({
  className = "",
  ...props
}: NeumorphicInputProps) {
  return (
    <input
      className={`bg-neumorphic-surface shadow-neumorphic-inset rounded-[2rem] px-7 py-5 text-lg font-semibold text-[#222831] outline-none transition-all duration-200 focus:shadow-neumorphic focus:ring-2 focus:ring-blue-300 w-full ${className}`}
      {...props}
    />
  );
}
