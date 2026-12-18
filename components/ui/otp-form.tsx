"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 60;

type OtpFormProps = {
  email: string;
};

export default function OtpForm({ email }: OtpFormProps) {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (secondsLeft === 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  function handleChange(index: number, value: string) {
    if (!/^[0-9]?$/.test(value)) return;

    const next = [...digits];
    next[index] = value;
    setDigits(next);

    if (value && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData("text").trim();
    if (!/^[0-9]+$/.test(pasted)) return;
    e.preventDefault();
    const next = pasted.slice(0, OTP_LENGTH).split("");
    setDigits([...next, ...Array(OTP_LENGTH - next.length).fill("")]);
    inputsRef.current[Math.min(next.length, OTP_LENGTH - 1)]?.focus();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const code = digits.join("");

    if (code.length < OTP_LENGTH) {
      setError("Please enter the full 6-digit code.");
      return;
    }

    setLoading(true);
    try {
      // TODO: replace with your real API route, e.g.:
      // await fetch("/api/auth/verify-otp", {
      //   method: "POST",
      //   body: JSON.stringify({ email, code }),
      // });
      router.push(`/forget-password/new-password?email=${encodeURIComponent(email)}`);
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (secondsLeft > 0) return;
    // TODO: replace with your real API route, e.g.:
    // await fetch("/api/auth/forgot-password", {
    //   method: "POST",
    //   body: JSON.stringify({ email }),
    // });
    setSecondsLeft(RESEND_SECONDS);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-8">
      <div className="flex justify-between gap-2">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className="h-14 w-12 text-center section-title bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary"
          />
        ))}
      </div>

      {error && <p className="body-text text-red-500">{error}</p>}

      <Button type={"submit"} size="lg" className="w-full h-12 cursor-pointer" disabled={loading}>
        {loading ? "Verifying..." : "Verify code"}
      </Button>

      <p className="body-text text-center text-gray-500">
        {secondsLeft > 0 ? (
          <>Resend code in {secondsLeft}s</>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            className="text-primary hover:underline cursor-pointer"
          >
            Resend code
          </button>
        )}
      </p>
    </form>
  );
}