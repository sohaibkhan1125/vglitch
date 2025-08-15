"use client";

import { useState, useEffect, useMemo } from 'react';
import type { DetermineZoomPointsInput } from '@/ai/flows/determine-zoom-points';
import { determineZoomPoints } from '@/ai/flows/determine-zoom-points';
import type { GenerateAudioGlitchPointsInput } from '@/ai/flows/generate-audio-glitch-points';
import { generateAudioGlitchPoints } from '@/ai/flows/generate-audio-glitch-points';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Header from '@/components/vglitch/Header';
import VideoUpload from '@/components/vglitch/VideoUpload';
import EffectControls from '@/components/vglitch/EffectControls';
import ProcessingView from '@/components/vglitch/ProcessingView';
import ResultView from '@/components/vglitch/ResultView';
import { RefreshCcw } from 'lucide-react';

export type ZoomFrequency = 'Occasional' | 'Often' | 'Random';
export type GlitchFrequency = 'Occasional' | 'Often' | 'Random';
export type GlitchIntensity = 'Low' | 'Medium' | 'High';

export default function Home() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoDuration, setVideoDuration] = useState<number>(0);
  
  const [zoomFrequency, setZoomFrequency] = useState<ZoomFrequency>('Occasional');
  const [glitchFrequency, setGlitchFrequency] = useState<GlitchFrequency>('Occasional');
  const [glitchIntensity, setGlitchIntensity] = useState<GlitchIntensity>('Low');

  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  
  const { toast } = useToast();

  useEffect(() => {
    if (videoFile) {
      const url = URL.createObjectURL(videoFile);
      setVideoUrl(url);

      const videoElement = document.createElement('video');
      videoElement.src = url;
      videoElement.onloadedmetadata = () => {
        setVideoDuration(videoElement.duration);
      };

      return () => {
        URL.revokeObjectURL(url);
      };
    }
  }, [videoFile]);

  const handleApplyEffects = async () => {
    if (!videoFile || !videoDuration) return;

    setIsProcessing(true);
    setIsFinished(false);
    setProgress(0);

    const progressInterval = setInterval(() => {
      setProgress(p => Math.min(p + 1, 95));
    }, 100);

    try {
      console.log('Generating effects...');
      const zoomInput: DetermineZoomPointsInput = { videoDuration, zoomFrequency };
      const glitchInput: GenerateAudioGlitchPointsInput = { videoDuration, glitchFrequency, glitchIntensity };
      
      const [zoomResult, glitchResult] = await Promise.all([
        determineZoomPoints(zoomInput),
        generateAudioGlitchPoints(glitchInput)
      ]);

      console.log('--- AI-Generated Effects ---');
      console.log('Zoom Points:', zoomResult.zoomPoints);
      console.log('Audio Glitches:', glitchResult);
      console.log('----------------------------');
      
      // In a real application, you would now send the video file and these generated
      // effect points to a backend service with FFmpeg/MoviePy for processing.
      // We simulate that processing step here.
      
      setProgress(100);
      toast({
        title: "Effects Generated",
        description: "AI analysis complete. Finalizing video...",
      });

    } catch (error) {
      console.error("Failed to generate AI effects:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate video effects. Please try again.",
      });
      setIsProcessing(false);
      clearInterval(progressInterval);
      return;
    }
    
    clearInterval(progressInterval);
    setTimeout(() => {
      setIsProcessing(false);
      setIsFinished(true);
    }, 1000);
  };
  
  const handleReset = () => {
    setVideoFile(null);
    setVideoUrl(null);
    setVideoDuration(0);
    setIsProcessing(false);
    setIsFinished(false);
    setProgress(0);
    setZoomFrequency('Occasional');
    setGlitchFrequency('Occasional');
    setGlitchIntensity('Low');
  };

  const currentView = useMemo(() => {
    if (isFinished) {
      return <ResultView videoUrl={videoUrl!} onReset={handleReset} />;
    }
    if (isProcessing) {
      return <ProcessingView progress={progress} />;
    }
    if (videoFile && videoUrl) {
      return (
        <EffectControls
          videoUrl={videoUrl}
          zoomFrequency={zoomFrequency}
          onZoomFrequencyChange={setZoomFrequency}
          glitchFrequency={glitchFrequency}
          onGlitchFrequencyChange={setGlitchFrequency}
          glitchIntensity={glitchIntensity}
          onGlitchIntensityChange={setGlitchIntensity}
          onApplyEffects={handleApplyEffects}
          onReset={handleReset}
        />
      );
    }
    return <VideoUpload onVideoSelect={setVideoFile} />;
  }, [isFinished, isProcessing, progress, videoFile, videoUrl, zoomFrequency, glitchFrequency, glitchIntensity]);


  return (
    <div className="flex flex-col items-center min-h-screen bg-background p-4 sm:p-6 md:p-8">
      <Header />
      <main className="w-full max-w-4xl mt-8">
        <Card className="w-full bg-card/50 backdrop-blur-sm border-border/20 shadow-2xl shadow-primary/10 rounded-xl">
          <CardContent className="p-4 sm:p-8">
            {currentView}
          </CardContent>
        </Card>
        {videoFile && !isProcessing && !isFinished && (
          <div className="mt-4 flex justify-center">
            <Button variant="ghost" onClick={handleReset} className="text-muted-foreground hover:text-foreground">
              <RefreshCcw className="mr-2 h-4 w-4"/>
              Start Over
            </Button>
          </div>
        )}
      </main>
      <footer className="mt-12 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} VGlitch. All rights reserved.</p>
        <p className="mt-1">Powered by AI and magic.</p>
      </footer>
    </div>
  );
}
