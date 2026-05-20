"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

const API_BASE_URL =
  typeof window !== "undefined"
    ? window.location.origin
    : process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export default function TokenVerificationPage() {
  const params = useParams();
  const token = params?.token as string;

  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [message, setMessage] = useState("Verifying your token...");
  const [credits, setCredits] = useState<number | null>(null);

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("No token provided in URL.");
      return;
    }

    fetch(`${API_BASE_URL}/api/earn/verify/${token}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Failed to verify token");
        }
        return data;
      })
      .then((data) => {
        setStatus("success");
        setMessage(data.message || "Credits added successfully!");
        setCredits(data.credits ?? null);
      })
      .catch((err) => {
        setStatus("error");
        setMessage(err.message || "Could not connect to server.");
      });
  }, [token]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <main className="flex flex-col items-center text-center">
        {status === "loading" && (
          <>
            {/* Spinner */}
            <div className="mb-6 h-12 w-12 animate-spin rounded-full border-4 border-slate-600 border-t-indigo-400" />
            <h1 className="text-xl font-semibold text-slate-200">
              {message}
            </h1>
          </>
        )}

        {status === "success" && (
          <>
            {/* Green checkmark */}
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20 ring-4 ring-green-500/30">
              <svg
                className="h-10 w-10 text-green-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="mb-2 text-2xl font-bold text-white">
              Credits Added!
            </h1>
            <p className="mb-4 text-slate-300">{message}</p>
            {credits !== null && (
              <p className="mb-6 text-lg font-semibold text-indigo-400">
                You now have <span className="text-2xl">{credits}</span>{" "}
                credits
              </p>
            )}
            <p className="text-sm text-slate-500">
              Redirecting to home page...
            </p>
          </>
        )}

        {status === "error" && (
          <>
            {/* Red X */}
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/20 ring-4 ring-red-500/30">
              <svg
                className="h-10 w-10 text-red-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h1 className="mb-2 text-2xl font-bold text-white">
              Something Went Wrong
            </h1>
            <p className="mb-6 text-slate-300">{message}</p>
            <a
              href="/"
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500"
            >
              Go Back Home
            </a>
          </>
        )}
      </main>
    </div>
  );
}
