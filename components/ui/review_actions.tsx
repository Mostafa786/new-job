"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ApplicationStatus } from "@/data/application";

type ReviewActionsProps = {
  applicationId: number;
  currentStatus: ApplicationStatus;
};

export default function ReviewActions({ applicationId, currentStatus }: ReviewActionsProps) {
  const [status, setStatus] = useState<ApplicationStatus>(currentStatus);
  const [loading, setLoading] = useState<ApplicationStatus | null>(null);

  async function updateStatus(newStatus: ApplicationStatus) {
    setLoading(newStatus);
    try {
      // TODO: replace with your real API route, e.g.:
      // await fetch(`/api/applications/${applicationId}`, {
      //   method: "PATCH",
      //   body: JSON.stringify({ status: newStatus }),
      // });
      setStatus(newStatus);
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="flex items-center gap-3 mt-3 flex-wrap">
      <Button
        onClick={() => updateStatus("accepted")}
        disabled={status === "accepted" || loading !== null}
        className="bg-emerald-500 hover:bg-emerald-600 text-white p-4 cursor-pointer"
      >
        <Check className="size-4" />
        {status === "accepted" ? "Accepted" : "Accept"}
      </Button>
      <Button
        onClick={() => updateStatus("rejected")}
        disabled={status === "rejected" || loading !== null}
        className="bg-red-500 hover:bg-red-600 text-white p-4 cursor-pointer"
      >
        <X className="size-4" />
        {status === "rejected" ? "Rejected" : "Reject"}
      </Button>
      {status === "underReview" && (
        <span className="body-text text-amber-500">Awaiting decision</span>
      )}
    </div>
  );
}