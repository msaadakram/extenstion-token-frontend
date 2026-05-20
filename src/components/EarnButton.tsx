"use client";

import { useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
// This component is for the extension popup (not the Vercel frontend)

interface EarnButtonProps {
  userId: string;
}

export default function EarnButton({ userId }: EarnButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleClick() {
    if (loading || done) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE_URL}/api/earn/generate-token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate link");
      }

      if (data.shortUrl) {
        window.open(data.shortUrl, "_blank");
        setDone(true);
      } else {
        throw new Error("No link returned from server");
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Could not connect to server";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={handleClick}
        disabled={loading || done}
        className="w-full max-w-xs rounded-xl bg-gradient-to-r from-amber-500 to-red-500 px-6 py-4 font-bold text-white shadow-lg shadow-red-500/30 transition-all hover:shadow-xl hover:shadow-red-500/40 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Generating..." : done ? "Done!" : "Earn 5 Free Credits"}
      </button>

      {error && (
        <p className="mt-2 text-sm text-red-400">{error}</p>
      )}

      {done && (
        <p className="mt-2 text-sm text-green-400">Link opened!</p>
      )}
    </div>
  );
}
