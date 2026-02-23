'use client';

export default function FooterStatus() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t-4 border-[var(--green)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="flex items-center justify-between px-4 py-3 text-xs uppercase tracking-wider">
        <div className="flex items-center gap-2 font-bold">
          <span className="text-[var(--green)]">◆</span>
          <span className="text-[var(--text)]">PUSHING BOUNDARIES</span>
          <span className="text-[var(--orange)]">◆</span>
          <span className="hidden sm:inline text-[var(--text)]">BREAKING NORMS</span>
        </div>
        <div className="hidden md:block font-bold text-[var(--orange)]">hello@schinxstudios.com</div>
      </div>
    </div>
  );
}
