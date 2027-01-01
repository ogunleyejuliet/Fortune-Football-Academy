import { Button } from "../../ui/Button";

export interface SuggestedPromptProps {
  prompt: string;
  onSelect: (prompt: string) => void;
}

export function SuggestedPrompt({ prompt, onSelect }: SuggestedPromptProps) {
  return (
    <Button variant="outlined" size="small" onClick={() => onSelect(prompt)}>
      {prompt}
    </Button>
  );
}
