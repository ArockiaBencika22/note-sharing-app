"use client";

import { FormEvent, useState } from "react";

export default function NewNotePage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [shareType, setShareType] = useState("TIME_BASED");
  const [accessType, setAccessType] = useState("PUBLIC");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      console.log({
        title,
        content,
        expiresAt,
        shareType,
        accessType,
      });

      const response = await fetch("/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
          expiresAt,
          shareType,
          accessType,
          password: password || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Failed to create note");
        return;
      }

      console.log("Share link:", `/share/${data.shareToken}`);

      setMessage("Note created successfully!");

      setTitle("");
      setContent("");
      setExpiresAt("");
      setPassword("");
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10 text-zinc-900">
      <section className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold">
          Create New Note
        </h1>

        <p className="mt-2 text-zinc-600">
          Create and share a secure note.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6 rounded-xl bg-white p-6 shadow-sm"
        >
          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter note title"
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Content */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Content
            </label>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your note..."
              rows={8}
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Expiry */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Expiry Date & Time
            </label>

            <input
              type="datetime-local"
              value={expiresAt}
              onChange={(e) => setExpiresAt(e.target.value)}
              className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Share Type */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Share Type
            </label>

            <select
              value={shareType}
              onChange={(e) => setShareType(e.target.value)}
              className="w-full rounded-md border px-3 py-2"
            >
              <option value="TIME_BASED">
                Time-based access
              </option>

              <option value="ONE_TIME">
                One-time access
              </option>
            </select>
          </div>

          {/* Access Type */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Access Type
            </label>

            <select
              value={accessType}
              onChange={(e) => setAccessType(e.target.value)}
              className="w-full rounded-md border px-3 py-2"
            >
              <option value="PUBLIC">
                Public
              </option>

              <option value="PASSWORD">
                Password protected
              </option>
            </select>
          </div>

          {/* Password */}
          {accessType === "PASSWORD" && (
            <div>
              <label className="mb-2 block text-sm font-medium">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Note"}
          </button>

          {/* Message */}
          {message && (
            <p className="text-center text-sm font-medium">
              {message}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}