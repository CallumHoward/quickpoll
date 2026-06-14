import type { PollOption } from "@/lib/poll-types";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Props = {
  options: Array<PollOption>;
  questionId: string;
  disabled: boolean;
  onSelect: (optionId: string) => void;
};

export function PollOptions({
  options,
  questionId,
  disabled,
  onSelect,
}: Props) {
  return (
    <RadioGroup
      aria-labelledby={questionId}
      onValueChange={onSelect}
      className="flex flex-col gap-3"
    >
      {options.map((option) => {
        const inputId = `opt-${option.id}`;
        return (
          <Label
            key={option.id}
            htmlFor={inputId}
            className={cn(
              "gap-3 text-base font-normal",
              disabled && "cursor-not-allowed opacity-50",
            )}
          >
            <RadioGroupItem
              id={inputId}
              value={option.id}
              disabled={disabled}
            />
            {option.text}
          </Label>
        );
      })}
    </RadioGroup>
  );
}
