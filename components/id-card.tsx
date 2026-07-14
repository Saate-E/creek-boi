"use client";

import html2canvas from "html2canvas";
import { Download } from "lucide-react";
import { useRef } from "react";
import type { Member } from "@/lib/types";
import { Button } from "@/components/ui/button";

export function IDCard({ member }: { member: Member }) {
  const card = useRef<HTMLDivElement>(null);
  const memberNumber = member.memberNumber ?? `CBM-${member.id.slice(0, 7).toUpperCase()}`;

  const download = async () => {
    if (!card.current) return;
    const canvas = await html2canvas(card.current, {
      scale: 3,
      useCORS: true,
      backgroundColor: "#ffffff",
    });
    const link = document.createElement("a");
    link.download = `CBM-ID-${memberNumber}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="space-y-4">
      <div
        ref={card}
        className="relative mx-auto aspect-[85.6/54] w-full max-w-[340px] overflow-hidden rounded-md border border-slate-300 shadow-lg"
        style={{
          backgroundImage: "url('/logo%201.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-white/88" />

        <div className="relative flex h-full items-stretch gap-3 p-3">
          <div className="aspect-[3/4] h-full shrink-0 overflow-hidden rounded border-2 border-creek bg-white">
            {member.passportUrl ? (
              <img
                src={member.passportUrl}
                alt={member.fullName}
                className="h-full w-full object-cover"
                crossOrigin="anonymous"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-slate-100 text-[8px] text-slate-400">
                No photo
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5 text-ink">
            <div>
              <p className="text-[9px] font-bold tracking-[0.2em] text-creek">CREEK BOI MOVEMENT</p>
              <p className="text-[7px] font-semibold tracking-[0.15em] text-slate-600">UNITED FOR SERVICE</p>
            </div>

            <div>
              <p className="truncate font-display text-sm font-bold leading-tight">{member.fullName}</p>
              <p className="mt-0.5 truncate text-[8px] text-slate-600">{member.location}</p>
              <p className="mt-0.5 truncate text-[8px] text-slate-600">{member.phone}</p>
            </div>

            <div>
              <p className="text-[7px] uppercase tracking-wider text-slate-500">Member No.</p>
              <p className="font-mono text-xs font-bold text-creek">{memberNumber}</p>
            </div>

            <p className="text-[7px] font-bold uppercase tracking-wider text-slate-500">Official Member</p>
          </div>
        </div>

        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-700 via-sun to-creek" />
      </div>

      <Button className="w-full" onClick={download}>
        <Download className="mr-2 h-4 w-4" />
        Download ID card
      </Button>
    </div>
  );
}
