"use client";

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/hooks/use-toast";

type VideoUploadProps = {
  onVideoSelect: (file: File) => void;
};

const supportedFormats = {
  'video/mp4': ['.mp4'],
  'video/quicktime': ['.mov'],
  'video/x-msvideo': ['.avi'],
};

export default function VideoUpload({ onVideoSelect }: VideoUploadProps) {
  const [isHover, setIsHover] = useState(false);
  const { toast } = useToast();

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    setIsHover(false);
    if (rejectedFiles.length > 0) {
      toast({
        variant: "destructive",
        title: "Invalid File Type",
        description: "Please upload a valid video file (MP4, MOV, AVI).",
      });
      return;
    }

    if (acceptedFiles.length > 0) {
      onVideoSelect(acceptedFiles[0]);
    }
  }, [onVideoSelect, toast]);

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: supportedFormats,
    multiple: false,
    noClick: true,
    noKeyboard: true,
    onDragEnter: () => setIsHover(true),
    onDragLeave: () => setIsHover(false),
  });

  return (
    <div className="flex flex-col items-center justify-center text-center space-y-6">
      <div
        {...getRootProps()}
        className={`w-full h-80 rounded-lg border-2 border-dashed flex flex-col items-center justify-center transition-all duration-300 ease-in-out cursor-pointer
        ${isDragActive || isHover ? 'border-primary bg-primary/10' : 'border-border/50 bg-background/20'}`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center p-8 space-y-4">
          <UploadCloud className={`h-16 w-16 transition-colors ${isDragActive || isHover ? 'text-primary' : 'text-muted-foreground'}`} />
          <p className="text-xl font-semibold">
            {isDragActive ? "Drop the video here..." : "Drag & drop a video file here"}
          </p>
          <p className="text-muted-foreground">or click the button below to select a file</p>
          <p className="text-sm text-muted-foreground/80">Supported formats: MP4, MOV, AVI</p>
        </div>
      </div>
      <Button onClick={open} size="lg" className="font-bold text-lg py-6 transition-all hover:shadow-lg hover:shadow-primary/40">
        <Video className="mr-2 h-5 w-5" />
        Select Video
      </Button>
    </div>
  );
}
