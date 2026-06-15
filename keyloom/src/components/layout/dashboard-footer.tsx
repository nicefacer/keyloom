export function DashboardFooter() {
  return (
    <footer className="border-t-2 border-primary/20 bg-white/80 backdrop-blur-xl px-6 py-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Keyloom. All rights reserved.</p>
        <p className="hidden sm:block">Retirement Income Marketplace</p>
      </div>
    </footer>
  );
}
