function Footer() {
  return (
    <footer className="border-t border-outline-variant px-6 py-4">
      <div className="flex flex-col items-center justify-between gap-2 text-label-sm text-on-surface-variant sm:flex-row">
        <p>© {new Date().getFullYear()} EcoSphere. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="transition-colors hover:text-on-surface">
            Privacy Policy
          </a>
          <a href="#" className="transition-colors hover:text-on-surface">
            Terms of Service
          </a>
          <a href="#" className="transition-colors hover:text-on-surface">
            Compliance
          </a>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
