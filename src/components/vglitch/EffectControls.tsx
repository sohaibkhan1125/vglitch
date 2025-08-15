"use client";

import type { ZoomFrequency, GlitchFrequency, GlitchIntensity } from '@/app/page';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Wand2 } from "lucide-react";

type EffectControlsProps = {
  videoUrl: string;
  zoomFrequency: ZoomFrequency;
  onZoomFrequencyChange: (value: ZoomFrequency) => void;
  glitchFrequency: GlitchFrequency;
  onGlitchFrequencyChange: (value: GlitchFrequency) => void;
  glitchIntensity: GlitchIntensity;
  onGlitchIntensityChange: (value: GlitchIntensity) => void;
  onApplyEffects: () => void;
  onReset: () => void;
};

export default function EffectControls({
  videoUrl,
  zoomFrequency,
  onZoomFrequencyChange,
  glitchFrequency,
  onGlitchFrequencyChange,
  glitchIntensity,
  onGlitchIntensityChange,
  onApplyEffects
}: EffectControlsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="w-full aspect-video bg-black rounded-lg overflow-hidden border border-border/50">
        <video src={videoUrl} controls className="w-full h-full" />
      </div>
      <div className="flex flex-col space-y-6">
        <div>
          <h2 className="text-2xl font-headline font-bold text-primary">Customize Effects</h2>
          <p className="text-muted-foreground mt-1">
            Tweak the AI-powered effects to your liking.
          </p>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="zoom-freq">Zoom Frequency</Label>
            <Select value={zoomFrequency} onValueChange={onZoomFrequencyChange}>
              <SelectTrigger id="zoom-freq" className="w-full">
                <SelectValue placeholder="Select zoom frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Occasional">Occasional</SelectItem>
                <SelectItem value="Often">Often</SelectItem>
                <SelectItem value="Random">Random</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="glitch-freq">Audio Glitch Frequency</Label>
            <Select value={glitchFrequency} onValueChange={onGlitchFrequencyChange}>
              <SelectTrigger id="glitch-freq" className="w-full">
                <SelectValue placeholder="Select glitch frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Occasional">Occasional</SelectItem>
                <SelectItem value="Often">Often</SelectItem>
                <SelectItem value="Random">Random</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="glitch-intensity">Audio Glitch Intensity</Label>
            <Select value={glitchIntensity} onValueChange={onGlitchIntensityChange}>
              <SelectTrigger id="glitch-intensity" className="w-full">
                <SelectValue placeholder="Select glitch intensity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Low">Low</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="High">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button onClick={onApplyEffects} size="lg" className="w-full font-bold text-lg py-6 transition-all hover:shadow-lg hover:shadow-primary/40">
          <Wand2 className="mr-2 h-5 w-5" />
          Apply Effects
        </Button>
      </div>
    </div>
  );
}
