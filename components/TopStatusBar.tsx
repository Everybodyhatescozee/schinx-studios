'use client';

export default function TopStatusBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-40 border-b-4 border-[var(--orange)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="flex items-center justify-between px-4 py-3 text-xs uppercase tracking-wider">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 animate-pulse rounded-full bg-[var(--green)]"></div>
          <div className="font-black text-[var(--orange)] text-lg" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>SCHINX STUDIOS</div>
        </div>
        <div className="hidden md:block font-bold text-[var(--green)]">EST. 2024</div>
        <div className="font-bold text-[var(--text)]">CREATIVE LAB</div>
      </div>
    </div>
  );
}
