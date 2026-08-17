"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Note = {
  title: string;
  content: string;
  expiresAt: string;
  shareType: string;
};

export default function SharedNotePage() {
  const params = useParams();
  const token = params.token as string;

  const [note, setNote] = useState<Note | null>(null);
  const [password, setPassword] = useState("");
  const [requiresPassword, setRequiresPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function accessNote(passwordValue = "") {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/notes/${token}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          password: passwordValue,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          setRequiresPassword(true);
        }

        setError(data.error || "Unable to access note");
        return;
      }

      setNote(data);
      setRequiresPassword(false);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    accessNote();
  }, [token]);

  if (loading && !note) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-50">
        <p className="text-zinc-600">Loading note...</p>
      </main>
    );
  }

  if (requiresPassword && !note) {
    return (
      <main className="min-h-screen bg-zinc-50 px-6 py-10">
        <section className="mx-auto max-w-md rounded-xl bg-white p-8 shadow-sm">
          <p className="text-sm font-medium text-indigo-600">
            Protected Note
          </p>

          <h1 className="mt-2 text-2xl font-bold">
            Enter Password
          </h1>

          <p className="mt-2 text-sm text-zinc-600">
            This note is password protected.
          </p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              accessNote(password);
            }}
            className="mt-6 space-y-4"
          >
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter password"
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {loading ? "Checking..." : "Unlock Note"}
            </button>
          </form>

          {error && (
            <p className="mt-4 text-sm font-medium text-red-600">
              {error}
            </p>
          )}
        </section>
      </main>
    );
  }

  if (error && !note) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
        <p className="text-red-600">{error}</p>
      </main>
    );
  }

  if (!note) {
    return null;
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10 text-zinc-900">
      <section className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-sm">
        <p className="text-sm font-medium text-indigo-600">
          Shared Note
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          {note.title}
        </h1>

        <div className="mt-6 whitespace-pre-wrap rounded-lg bg-zinc-50 p-5 text-zinc-700">
          {note.content}
        </div>

        <p className="mt-6 text-sm text-zinc-500">
          Expires: {new Date(note.expiresAt).toLocaleString()}
        </p>
      </section>
    </main>
  );
}