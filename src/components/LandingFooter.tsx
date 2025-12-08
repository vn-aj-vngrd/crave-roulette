interface LandingFooterProps {
  compact?: boolean;
}

export function LandingFooter({ compact = false }: LandingFooterProps) {
  return (
    <footer
      className={`w-full px-6 backdrop-blur-sm ${
        compact
          ? "border-t-0 bg-transparent py-4"
          : "border-border/40 bg-background/50 border-t py-8"
      }`}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 md:flex-row">
        <div className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Crave Roulette. All rights reserved.
        </div>
        <div className="text-muted-foreground flex items-center gap-6 text-sm font-medium">
          <a href="#" className="hover:text-foreground transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            About
          </a>
        </div>
      </div>
    </footer>
  );
}
