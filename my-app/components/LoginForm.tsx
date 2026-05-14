"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Interface for LoginForm component props.
 */
interface LoginFormProps {
  /** Optional callback to execute after successful login */
  onSuccess?: () => void;
  /** Optional custom redirect path, defaults to /dashboard */
  redirectPath?: string;
}

/**
 * A type-safe Login Form component for Next.js.
 */
const LoginForm: React.FC<LoginFormProps> = ({
  onSuccess,
  redirectPath = "/dashboard",
}) => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // API request to the backend auth route
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid credentials. Please try again.");
      }

      // Handle successful authentication
      if (onSuccess) {
        onSuccess();
      } else {
        router.push(redirectPath);
        router.refresh(); // Refresh to update server-side auth state
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">Sign In</h2>
        <p className="text-sm text-slate-500">Enter your credentials to access your account</p>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-md">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Email Address</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="name@company.com" />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-slate-700">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="••••••••" />
        </div>
      </div>

      <button type="submit" disabled={isLoading} className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-200">
        {isLoading ? "Authenticating..." : "Sign In"}
      </button>
    </form>
  );
};

export default LoginForm;