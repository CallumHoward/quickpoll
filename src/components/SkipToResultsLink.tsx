import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type Props = { onSkip: () => void };

export function SkipToResultsLink({ onSkip }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 5000);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <Button
      variant="link"
      onClick={onSkip}
      className="self-start px-0 text-muted-foreground underline hover:text-foreground hover:no-underline"
    >
      Skip to results
    </Button>
  );
}
