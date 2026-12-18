"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please enter your email.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      router.push(`/forget-password/otp?email=${encodeURIComponent(email)}`);
    }, 1000);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-8">
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="body-text text-gray-400">Email</label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          className="h-12 bg-white/5 border-white/10"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {error && <p className="body-text text-red-500">{error}</p>}

      <Button type={"submit"} size="lg" className="w-full h-12 cursor-pointer" disabled={loading}>
        {loading ? "Sending..." : "Send code"}
      </Button>
    </form>
  );
}