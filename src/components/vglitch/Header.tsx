import VGlitchIcon from "./VGlitchIcon";

export default function Header() {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="flex items-center space-x-3">
        <VGlitchIcon className="h-10 w-10 sm:h-12 sm:w-12 text-primary" />
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold tracking-tighter">
          VGlitch
        </h1>
      </div>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground sm:text-xl">
        Automatically add stunning zoom and audio glitch effects to your videos with the power of AI.
      </p>
    </header>
  );
}
