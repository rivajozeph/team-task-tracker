// Server Component: it only renders the static shell (title in the HTML,
// good for LCP) and hands the interactive part to a Client Component.
import { TaskTracker } from "@/components/TaskTracker";

export default function Home() {
  return (
    <main className="page">
      <header className="page-header">
        <h1>Team Task Tracker</h1>
        <p>Create, assign and track your team&apos;s tasks.</p>
      </header>
      <TaskTracker />
    </main>
  );
}
