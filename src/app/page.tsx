import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-10 text-zinc-900">
      <section className="mx-auto max-w-4xl">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-indigo-600">My Workspace</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">My Notes</h1>
          </div>

        <Link href="/notes/new" className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
          New Note </Link>
        </header>

        <Card className="mt-10">
          <CardHeader>
            <CardTitle>Welcome to your notes</CardTitle>
            <CardDescription>
              Your notes will appear here after you create them.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <p className="text-sm text-zinc-600">
              Start by creating your first note. Later, you can share it through
              a secure expiring link.
            </p>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}