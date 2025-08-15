"use client";

import { Button } from "@/components/ui/button";
import { Download, RefreshCcw } from "lucide-react";

type ResultViewProps = {
  videoUrl: string;
  onReset: () => void;
};

export default function ResultView({ videoUrl, onReset }: ResultViewProps) {
  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = `vglitch_output_${Date.now()}.mp4`; // Suggest a filename
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <h2 className="text-3xl font-headline font-bold text-primary">Processing Complete!</h2>
      <div className="w-full max-w-xl aspect-video bg-black rounded-lg overflow-hidden border border-primary/50 shadow-lg shadow-primary/20">
        <video src={videoUrl} controls autoPlay loop className="w-full h-full" />
      </div>
      <p className="text-muted-foreground text-center">
        Your video is ready. Preview it above and download your masterpiece.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
        <Button onClick={handleDownload} size="lg" className="w-full font-bold text-lg py-6 flex-1 transition-all hover:shadow-lg hover:shadow-primary/40">
          <Download className="mr-2 h-5 w-5" />
          Download
        </Button>
        <Button onClick={onReset} size="lg" variant="outline" className="w-full font-bold text-lg py-6 flex-1">
          <RefreshCcw className="mr-2 h-5 w-5" />
          Start Over
        </Button>
      </div>
    </div>
  );
}
