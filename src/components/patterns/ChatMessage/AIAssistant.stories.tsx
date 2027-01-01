import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ChatMessage } from "./ChatMessage";
import { CitationCard } from "../CitationCard/CitationCard";
import { SuggestedPrompt } from "../SuggestedPrompt/SuggestedPrompt";

const meta: Meta<typeof ChatMessage> = {
  title: "Patterns/AI Assistant/Overview",
  component: ChatMessage,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ChatMessage>;

export const AssistantPatterns: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--spacing-12)", maxWidth: "38rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-8)" }}>
        <SuggestedPrompt prompt="What is the grace period after expiry?" onSelect={() => {}} />
        <SuggestedPrompt prompt="How do sibling renewals work?" onSelect={() => {}} />
      </div>
      <ChatMessage
        sender="Guardian"
        timestamp="14:02 WAT"
        message="How many sessions are covered by grace after expiry?"
      />
      <ChatMessage
        sender="Ask FFA"
        timestamp="14:02 WAT"
        message="Grace covers the next three assigned non-cancelled sessions following expiry, including missed sessions."
        citations={
          <CitationCard
            title="Grace & Renewal Policy"
            sourceRef="FFA-KB-012 v2"
            excerpt="Three assigned non-cancelled sessions following expiry..."
          />
        }
      />
    </div>
  ),
};
