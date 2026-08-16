import { Button } from "@/components/ui/button";


export default function NewNotePage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10 text-zinc-900">
      <section className="mx-auto max-w-2xl">
        <p className="text-sm font-semibold text-indigo-600">My Notes</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">
          Create a new note
        </h1>
        <p className="mt-3 text-zinc-600">
          Capture your idea now. Saving it to the database comes next.
        </p>

        <div className="mt-8 space-y-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">
              Title
            </label>
            <input
              id="title"
              type="text"
              placeholder="Enter a note title"
              className="w-full rounded-md border border-zinc-300 px-3 py-2 outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="content" className="text-sm font-medium">
              Content
            </label>
            <textarea
              id="content"
              placeholder="Write your note here..."
              rows={8}
              className="w-full rounded-md border border-zinc-300 px-3 py-2 outline-none focus:border-indigo-500"
            />
          </div>

          <Button type="button">Save Note</Button>
        </div>
      </section>
    </main>
  );
}