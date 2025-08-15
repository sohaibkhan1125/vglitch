import { cn } from "@/lib/utils";

type VGlitchIconProps = React.SVGProps<SVGSVGElement>;

export default function VGlitchIcon({ className, ...props }: VGlitchIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("lucide lucide-clapperboard", className)}
      {...props}
    >
      <defs>
        <filter id="glitch">
          <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="1" result="warp" />
          <feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="1" in="SourceGraphic" in2="warp" />
        </filter>
      </defs>
      <path d="M4 11v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V11" />
      <path d="M4 11V6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v5" style={{ filter: 'url(#glitch)', transform: 'translateX(-1px)' }}/>
      <path d="m4 11 8 8 8-8" />
      <path d="m12 3-1.414 1.414" className="text-accent" style={{ transform: 'translateX(2px) translateY(1px)' }} />
      <path d="M20 3 8.5 14.5" className="text-primary" style={{ transform: 'translateX(-0.5px) translateY(-0.5px)' }}/>
    </svg>
  );
}
