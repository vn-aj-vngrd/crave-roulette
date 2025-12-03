export function LandingFooter() {
  return (
    <footer className="w-full border-t border-border/40 bg-background/50 backdrop-blur-sm py-8 px-6">
      <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Crave Roulette. All rights reserved.
        </div>
        <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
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
