"use client";
import React from "react";

interface NeumorphicButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

export default function NeumorphicButton({
  children,
  className = "",
  icon,
  ...props
}: NeumorphicButtonProps) {
  return (
    <button
      className={`bg-neumorphic-surface shadow-neumorphic rounded-[2rem] px-10 py-5 text-lg font-semibold text-[#222831] transition-all duration-200 hover:shadow-neumorphic-inset focus:shadow-neumorphic-inset active:shadow-neumorphic-inset hover:bg-[#e6ecf5] focus:bg-[#e6ecf5] active:bg-[#e0e5ec] outline-none w-full cursor-pointer flex items-center justify-center gap-3 ${className}`}
      {...props}
    >
      {icon && <span className="text-2xl flex items-center">{icon}</span>}
      {children}
    </button>
  );
}
