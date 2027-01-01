"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type NewPasswordFormProps = {
  email: string;
};

export default function NewPasswordForm({ email }: NewPasswordFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!password || !confirmPassword) {
      setError("Please fill in both fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      // TODO: replace with your real API route, e.g.:
      // await fetch("/api/auth/reset-password", {
      //   method: "POST",
      //   body: JSON.stringify({ email, password }),
      // });
      router.push("/login");
    }, 1000);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-8">
      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="body-text text-gray-400">New password</label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          className="h-12 bg-white/5 border-white/10"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="confirmPassword" className="body-text text-gray-400">Confirm password</label>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="••••••••"
          className="h-12 bg-white/5 border-white/10"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </div>

      {error && <p className="body-text text-red-500">{error}</p>}

      <Button type="submit" size="lg" className="w-full h-12 cursor-pointer" disabled={loading}>
        {loading ? "Saving..." : "Reset password"}
      </Button>
    </form>
  );
}