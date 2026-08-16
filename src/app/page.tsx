export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 text-zinc-900">
      <section className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
          Note-Taking App
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Capture ideas. Share them securely.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
          Create, organize, and securely share your notes with expiring links.
        </p>

        <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Coming in this assessment</h2>
          <ul className="mt-4 space-y-2 text-zinc-600">
            <li>• Create and manage personal notes</li>
            <li>• Secure sign-in and protected notes</li>
            <li>• Expiring share links with view counts</li>
          </ul>
        </div>
      </section>
    </main>
  );
}