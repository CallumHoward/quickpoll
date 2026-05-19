import { useEffect, useState } from "react";

type Props = { onSkip: () => void };

export function SkipToResultsLink({ onSkip }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 5000);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <button
      type="button"
      onClick={onSkip}
      className="cursor-pointer self-start text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-2"
    >
      Skip to results
    </button>
  );
}
