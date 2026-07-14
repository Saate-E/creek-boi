"use client";

import type { GalleryItem, Member } from "@/lib/types";

const USERS_KEY = "cbm-members";
const GALLERY_KEY = "cbm-gallery";

const read = <T,>(key: string): T[] => {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(key) ?? "[]") as T[]; } catch { return []; }
};
const write = <T,>(key: string, value: T[]) => localStorage.setItem(key, JSON.stringify(value));
const id = () => crypto.randomUUID();
const timestamp = () => ({ toDate: () => new Date() }) as Member["registrationDate"];

export const localData = {
  members: () => read<Member>(USERS_KEY),
  findMemberByEmail: (email: string) => read<Member>(USERS_KEY).find((m) => m.email === email.trim().toLowerCase()),
  addMember: (member: Omit<Member, "id" | "registrationDate" | "status" | "isApproved" | "memberNumber">) => {
    const members = read<Member>(USERS_KEY);
    const memberId = id();
    const newMember: Member = {
      ...member,
      id: memberId,
      memberNumber: `CBM-${memberId.slice(0, 7).toUpperCase()}`,
      status: "approved",
      isApproved: true,
      registrationDate: timestamp(),
    };
    members.unshift(newMember);
    write(USERS_KEY, members);
    return newMember;
  },
  approveMember: (memberId: string) => write(USERS_KEY, read<Member>(USERS_KEY).map((m) => m.id === memberId ? { ...m, status: "approved", isApproved: true } : m)),
  gallery: () => read<GalleryItem>(GALLERY_KEY),
  addGallery: (imageUrl: string, caption: string) => { const items = read<GalleryItem>(GALLERY_KEY); items.unshift({ id: id(), imageUrl, caption, createdAt: timestamp() }); write(GALLERY_KEY, items); },
};
