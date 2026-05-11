"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, StopCircle } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  isSpeaking?: boolean;
  onStopSpeaking?: () => void;
}

export function ChatInput({
  onSend,
  disabled = false,
  isSpeaking = false,
  onStopSpeaking,
}: ChatInputProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 p-4 border-t border-border bg-background"
    >
      {isSpeaking && onStopSpeaking && (
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={onStopSpeaking}
          className="shrink-0"
        >
          <StopCircle className="w-5 h-5 text-destructive" />
        </Button>
      )}
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Say something..."
        disabled={disabled}
        className="flex-1"
      />
      <Button
        type="submit"
        disabled={disabled || !input.trim()}
        className="shrink-0"
      >
        <Send className="w-5 h-5" />
      </Button>
    </form>
  );
}
