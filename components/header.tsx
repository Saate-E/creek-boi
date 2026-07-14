"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { localData } from "@/lib/local-data";
import type { Member } from "@/lib/types";
import { IDCard } from "@/components/id-card";
import { Button } from "@/components/ui/button";

const links = [{ href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/gallery", label: "Gallery" }, { href: "/registration", label: "Registration" }];

const normalizePath = (path: string) => (path === "/" ? "/" : path.replace(/\/$/, ""));

export function Header() {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [member, setMember] = useState<Member | null>(null);
  const isActive = (href: string) => normalizePath(pathname) === normalizePath(href);
  const navClass = (href: string) => isActive(href) ? "font-bold text-creek after:mt-1 after:block after:h-0.5 after:rounded-full after:bg-sun" : "hover:text-creek";
  const lookup = (event: React.FormEvent) => { event.preventDefault(); setMessage(""); setMember(null); const found = localData.findMemberByEmail(email); if (!found) return setMessage("Email not registered."); if (!found.isApproved) return setMessage("Your ID is still pending. Please check back later."); setMember(found); };

  if (pathname.startsWith("/admin")) return null;
  return <><header className="sticky top-0 z-30 border-b border-slate-100 bg-white/95 px-5 py-4 backdrop-blur"><div className="mx-auto flex max-w-6xl items-center justify-between"><Link href="/" className="flex shrink-0 items-center"><Image src="/logo%201.png" alt="Creek Boi Movement" width={220} height={88} className="h-[5.5rem] w-auto object-contain" priority /></Link><nav className="hidden items-center gap-7 text-sm font-medium md:flex">{links.map((item) => <Link key={item.href} href={item.href} className={navClass(item.href)}>{item.label}</Link>)}</nav><Button size="sm" onClick={() => setOpen(true)}><Search className="mr-2 h-4 w-4"/>Download ID</Button><button className="ml-2 md:hidden" onClick={() => setMobile(!mobile)}>{mobile ? <X/> : <Menu/>}</button></div>{mobile && <nav className="mx-auto mt-4 flex max-w-6xl flex-col gap-3 border-t pt-4 text-sm md:hidden">{links.map((item) => <Link onClick={() => setMobile(false)} key={item.href} href={item.href} className={navClass(item.href)}>{item.label}</Link>)}</nav>}</header>{open && <div className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4"><div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"><button onClick={() => setOpen(false)} className="absolute right-4 top-4"><X size={20}/></button><h2 className="font-display text-2xl">Retrieve your membership ID</h2><p className="mt-1 text-sm text-slate-500">Enter the email used during registration.</p>{member ? <div className="mt-5"><IDCard member={member}/></div> : <form onSubmit={lookup} className="mt-5 space-y-3"><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-creek"/><Button className="w-full" type="submit">Find my ID</Button>{message && <p role="alert" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">{message}</p>}</form>}</div></div>}</>;
}
