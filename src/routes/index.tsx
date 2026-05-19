import { Link, createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({ component: Landing });

function Landing() {
  return (
    <main className="w-full max-w-xl p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Quick Poll</h1>
      <p className="text-muted-foreground">
        Single-choice polls in seconds. No accounts, no friction. Share the link
        anywhere — including Notion — and watch results stream in live.
      </p>
      <Button asChild>
        <Link to="/new">Create a poll</Link>
      </Button>
    </main>
  );
}
