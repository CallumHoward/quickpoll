import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createPoll } from "@/lib/poll-store";

export const Route = createFileRoute("/new")({ component: NewPollPage });

function NewPollPage() {
  const navigate = useNavigate();
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState<Array<string>>(["", ""]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trimmedNonEmpty = options.map((o) => o.trim()).filter(Boolean);
  const canSubmit =
    !submitting && question.trim().length > 0 && trimmedNonEmpty.length >= 2;

  function setOption(index: number, value: string) {
    setOptions((prev) => prev.map((o, i) => (i === index ? value : o)));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const id = await createPoll({ question, options });
      await navigate({ to: "/$pollId", params: { pollId: id } });
    } catch (error_) {
      setError(
        error_ instanceof Error ? error_.message : "Failed to create poll",
      );
      setSubmitting(false);
    }
  }

  return (
    <main className="w-full max-w-xl p-6">
      <Card>
        <CardHeader>
          <CardTitle>Create a poll</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="question">Question</Label>
              <Input
                id="question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={280}
                required
              />
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="text-sm font-medium">Options</legend>
              {options.map((opt, i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    aria-label={`Option ${i + 1}`}
                    value={opt}
                    onChange={(e) => setOption(i, e.target.value)}
                    maxLength={120}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() =>
                      setOptions((prev) => prev.filter((_, j) => j !== i))
                    }
                    disabled={options.length <= 2}
                    aria-label={`Remove option ${i + 1}`}
                  >
                    ×
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="secondary"
                onClick={() => setOptions((prev) => [...prev, ""])}
                disabled={options.length >= 10}
              >
                Add option
              </Button>
            </fieldset>

            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}

            <Button type="submit" disabled={!canSubmit}>
              {submitting ? "Creating…" : "Create poll"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
