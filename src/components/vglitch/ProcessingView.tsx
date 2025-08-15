"use client";

import { Progress } from "@/components/ui/progress";

type ProcessingViewProps = {
  progress: number;
};

const messages = [
  "Analyzing video frames...",
  "Syncing with audio track...",
  "Calculating optimal zoom points...",
  "Injecting digital chaos...",
  "Generating audio distortions...",
  "Applying glitch matrix...",
  "Rendering final cut...",
  "Polishing the pixels...",
  "Almost there..."
];

export default function ProcessingView({ progress }: ProcessingViewProps) {
  const messageIndex = Math.min(Math.floor(progress / (100 / messages.length)), messages.length - 1);
  const currentMessage = messages[messageIndex];

  return (
    <div className="flex flex-col items-center justify-center space-y-6 min-h-[400px]">
      <h2 className="text-3xl font-headline font-bold text-primary animate-pulse">
        Applying Effects...
      </h2>
      <div className="w-full max-w-md">
        <Progress value={progress} className="h-4" />
        <p className="text-center mt-4 text-muted-foreground transition-opacity duration-500">
          {currentMessage}
        </p>
      </div>
      <p className="text-sm text-muted-foreground/50">Please keep this window open.</p>
    </div>
  );
}
