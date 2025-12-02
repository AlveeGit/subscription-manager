"use client";
import React from "react";

interface NeumorphicCircleButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

export default function NeumorphicCircleButton({
  children,
  className = "",
  icon,
  ...props
}: NeumorphicCircleButtonProps) {
  return (
    <button
      className={`bg-neumorphic-surface shadow-neumorphic-circle rounded-full w-16 h-16 flex items-center justify-center text-2xl font-semibold text-[#222831] transition-all duration-200 hover:shadow-neumorphic-inset focus:shadow-neumorphic-inset active:shadow-neumorphic-inset outline-none cursor-pointer ${className}`}
      {...props}
    >
      {icon ? icon : children}
    </button>
  );
}
