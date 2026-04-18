const AppFooter = () => (
  <footer className="border-t bg-card px-4 py-4 sm:px-6">
    <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
      <span>© 2026 College of Engineering and Management Nagpur. All rights reserved.</span>
      <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-end">
        <button className="hover:text-foreground transition-colors">Privacy Policy</button>
        <button className="hover:text-foreground transition-colors">Terms & Conditions</button>
      </div>
    </div>
  </footer>
);

export default AppFooter;
