"use client";
import { useEffect } from "react";

// Real AdSense unit in a clearly separate, labelled block. Never place it on or over buttons.
export default function AdSlot({ slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT }: { slot?: string }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_ID;
  useEffect(() => {
    try { ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({}); } catch {}
  }, []);
  return (
    <div className="my-8 rounded-lg border border-dashed bg-white p-3 text-center">
      <small className="mb-1 block text-[10px] uppercase tracking-widest text-stone-400">Advertisement</small>
      {client && slot ? (
        <ins className="adsbygoogle" style={{ display: "block" }} data-ad-client={client}
          data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
      ) : <div className="py-6 text-sm text-stone-400">Ad unit (set NEXT_PUBLIC_ADSENSE_ID and _SLOT)</div>}
    </div>
  );
}
