'use client';
// 押すと画面いっぱいに拡大して見せる画像。もう一度押すか Esc で閉じる
import { useEffect, useState } from 'react';

export default function ZoomImage({ src, full, alt, closeLabel = '閉じる' }: { src: string; full?: string; alt: string; closeLabel?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-100" aria-label={alt}>
        <img src={src} alt={alt} className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]" />
        <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-black/55 px-2 py-1 text-[11px] text-white">＋</span>
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)} className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/85 p-3 sm:p-8">
          <img src={full || src} alt={alt} className="max-h-full max-w-full rounded-lg shadow-2xl" />
          <button type="button" onClick={() => setOpen(false)} className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-sm text-slate-800">
            {closeLabel} ✕
          </button>
        </div>
      )}
    </>
  );
}
