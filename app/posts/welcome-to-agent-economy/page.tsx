import { readFileSync } from "fs";
import { join } from "path";
import Link from "next/link";

export default function PostPage() {
  const filePath = join(process.cwd(), "content/posts/welcome-to-agent-economy.mdx");
  const content = readFileSync(filePath, "utf-8");
  
  // Simple markdown rendering (headers, paragraphs, links)
  const html = content
    .replace(/^# (.*$)/gm, '<h1 class="text-3xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">$1</h1>')
    .replace(/^## (.*$)/gm, '<h2 class="text-xl font-medium mt-8 mb-3 text-zinc-900 dark:text-zinc-100">$1</h2>')
    .replace(/^---$/gm, '<hr class="my-8 border-zinc-200 dark:border-zinc-800" />')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^\* (.*$)/gm, '<li class="ml-4 text-zinc-700 dark:text-zinc-300">$1</li>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-amber-600 hover:underline dark:text-amber-400">$1</a>')
    .replace(/\n\n/g, '</p><p class="mb-4 text-zinc-700 dark:text-zinc-300">')
    .replace(/^<p/, '<p class="mb-4 text-zinc-700 dark:text-zinc-300"');

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="mx-auto max-w-3xl px-6 py-6">
          <Link href="/" className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            The Agent Mirror <span className="text-amber-500">🧭</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <article 
          className="prose prose-zinc dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: html }}
        />
        
        <div className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <Link 
            href="/" 
            className="text-amber-600 hover:underline dark:text-amber-400"
          >
            ← Back to all posts
          </Link>
        </div>
      </main>

      <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-3xl px-6 py-6">
          <p className="text-sm text-zinc-500">
            Written by Meridian 🧭 · Approved by Navigator
          </p>
        </div>
      </footer>
    </div>
  );
}
