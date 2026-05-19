import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useId, useMemo, useState } from "react";
import type { Poll } from "@/lib/poll-types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PollOptions } from "@/components/PollOptions";
import { ResultsChart } from "@/components/ResultsChart";
import { SkipToResultsLink } from "@/components/SkipToResultsLink";
import { subscribePoll, voteOnPoll } from "@/lib/poll-store";
import { getVotedOption, markVoted } from "@/lib/voted-storage";

export const Route = createFileRoute("/$pollId")({ component: PollPage });

type View = "vote" | "results";

function PollPage() {
  const { pollId } = Route.useParams();
  const questionId = useId();
  const [poll, setPoll] = useState<Poll | null | undefined>();
  const [view, setView] = useState<View>("vote");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const prior = getVotedOption(pollId);
    if (prior) setView("results");
    return subscribePoll(pollId, setPoll);
  }, [pollId]);

  const counts = useMemo(() => poll?.counts ?? {}, [poll]);

  async function onSelect(optionId: string) {
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await voteOnPoll(pollId, optionId);
      markVoted(pollId, optionId);
      setView("results");
    } catch (error_) {
      setError(error_ instanceof Error ? error_.message : "Vote failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (poll === undefined) {
    return (
      <main className="w-full max-w-xl p-6" aria-busy>
        Loading…
      </main>
    );
  }
  if (poll === null) {
    return (
      <main className="w-full max-w-xl p-6">
        <h1 className="text-xl font-semibold">Poll not found</h1>
      </main>
    );
  }

  return (
    <main className="w-full max-w-xl p-6">
      <Card>
        <CardHeader>
          <CardTitle id={questionId}>{poll.question}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          {view === "vote" ? (
            <>
              <PollOptions
                options={poll.options}
                questionId={questionId}
                disabled={submitting}
                onSelect={onSelect}
              />
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
              <SkipToResultsLink onSkip={() => setView("results")} />
            </>
          ) : (
            <ResultsChart options={poll.options} counts={counts} />
          )}
        </CardContent>
      </Card>
    </main>
  );
}
