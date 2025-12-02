"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { NeumorphicCard, NeumorphicButton } from "./components";

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  function handleDashboard() {
    if (session?.user.role === "admin") {
      router.push("/admin");
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <NeumorphicCard className="max-w-lg w-full flex flex-col items-center p-10">
        <h1 className="text-4xl font-extrabold mb-4 text-center">
          Subscription Manager
        </h1>
        <p className="text-lg text-gray-600 mb-8 text-center">
          Manage your digital service subscriptions, billing, and payments with
          ease.
        </p>
        {status === "loading" ? (
          <div>Loading...</div>
        ) : session ? (
          <NeumorphicButton className="w-full" onClick={handleDashboard}>
            Go to Dashboard
          </NeumorphicButton>
        ) : (
          <div className="flex gap-4 w-full">
            <NeumorphicButton
              className="w-1/2"
              onClick={() => router.push("/auth/signin")}
            >
              Sign In
            </NeumorphicButton>
            <NeumorphicButton
              className="w-1/2"
              onClick={() => router.push("/auth/register")}
            >
              Register
            </NeumorphicButton>
          </div>
        )}
      </NeumorphicCard>
      <style jsx global>{`
        .shadow-neumorphic {
          box-shadow: 8px 8px 24px #d1d9e6, -8px -8px 24px #ffffff;
        }
      `}</style>
    </div>
  );
}
