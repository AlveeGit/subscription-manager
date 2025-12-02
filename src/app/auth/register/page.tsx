"use client";
import { useState } from "react";
import {
  NeumorphicCard,
  NeumorphicInput,
  NeumorphicButton,
} from "../../components";
import NeumorphicCircleButton from "../../components/NeumorphicCircleButton";
import { FaGoogle, FaFacebookF, FaTwitter } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) setError(data.error || "Registration failed");
    else setSuccess("Registration successful! You can now sign in.");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-neumorphic-bg">
      <NeumorphicCard className="w-full max-w-md">
        {/* Tab Switch */}
        <div className="flex justify-between items-center mb-10">
          <button
            className="w-1/2 mr-2 text-gray-500 bg-transparent border-none outline-none text-lg font-semibold cursor-pointer"
            onClick={() => router.push("/auth/signin")}
            type="button"
          >
            Login
          </button>
          <NeumorphicButton
            className="w-1/2 ml-2 !shadow-neumorphic text-gray-800 !bg-neumorphic-surface !rounded-[2rem] !py-4 !px-0 !text-lg !font-semibold"
            style={{
              boxShadow: "8px 8px 16px #bfc6d1, -8px -8px 16px #ffffff",
            }}
            onClick={() => {}}
            disabled
          >
            Register
          </NeumorphicButton>
        </div>
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block mb-2 font-medium">Name</label>
            <NeumorphicInput
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block mb-2 font-medium">Email</label>
            <NeumorphicInput
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block mb-2 font-medium">Password</label>
            <NeumorphicInput
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <NeumorphicButton
            type="submit"
            className="mt-4 text-lg"
            icon={<span className="text-xl">🔒</span>}
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </NeumorphicButton>
        </form>
        <div className="flex items-center my-10">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="mx-4 text-gray-400">Or continue with</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>
        <div className="flex justify-center gap-8 mt-2 mb-2">
          <NeumorphicCircleButton
            aria-label="Sign up with Google"
            icon={<FaGoogle />}
          />
          <NeumorphicCircleButton
            aria-label="Sign up with Facebook"
            icon={<FaFacebookF />}
          />
          <NeumorphicCircleButton
            aria-label="Sign up with Twitter"
            icon={<FaTwitter />}
          />
        </div>
      </NeumorphicCard>
    </div>
  );
}
