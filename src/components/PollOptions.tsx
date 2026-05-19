import type { PollOption } from "@/lib/poll-types";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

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
          <div key={option.id} className="flex items-center gap-3">
            <RadioGroupItem
              id={inputId}
              value={option.id}
              disabled={disabled}
              aria-label={option.text}
            />
            <span
              aria-hidden="true"
              className="cursor-pointer text-base"
              onClick={() => {
                if (!disabled) onSelect(option.id);
              }}
            >
              {option.text}
            </span>
          </div>
        );
      })}
    </RadioGroup>
  );
}
