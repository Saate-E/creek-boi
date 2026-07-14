"use client";

import { useState } from "react";
import { IDCard } from "@/components/id-card";
import { localData } from "@/lib/local-data";
import type { Member } from "@/lib/types";
import { Button } from "@/components/ui/button";

export default function RegistrationPage() {
  const [member, setMember] = useState<Member | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const form = new FormData(event.currentTarget);
      const photo = form.get("photo") as File;
      const passportUrl = photo?.size
        ? await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = reject;
            reader.readAsDataURL(photo);
          })
        : "";

      const newMember = localData.addMember({
        fullName: String(form.get("fullName")),
        email: String(form.get("email")).trim().toLowerCase(),
        phone: String(form.get("phone")),
        gender: String(form.get("gender")),
        location: `${form.get("community")}, ${form.get("lga")}, ${form.get("state")}`,
        passportUrl,
      });
      setMember(newMember);
    } catch {
      setError("We could not complete your registration. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="bg-slate-100 px-4 py-10 md:py-16">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border-4 border-creek bg-white shadow-xl">
        <div className="grid h-2 grid-cols-3"><span className="bg-red-700"/><span className="bg-sun"/><span className="bg-creek"/></div>
        <div className="p-5 md:p-10">
          <header className="border-b-4 border-ink pb-5 text-center">
            <p className="font-display text-3xl font-bold italic tracking-tight md:text-4xl">CREEK <span className="text-red-700">BOI</span></p>
            <p className="mt-1 text-xs font-bold tracking-[.38em] text-sun">MOVEMENT</p>
            <h1 className="mt-5 inline-block bg-ink px-5 py-2 text-lg font-bold text-white md:text-2xl">MEMBERSHIP REGISTRATION FORM</h1>
          </header>

          {member ? (
            <div className="my-8 space-y-6">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center text-emerald-900">
                <p className="text-lg font-bold">Registration successful!</p>
                <p className="mt-2">Your membership ID card is ready. Download it below or retrieve it anytime from the header.</p>
              </div>
              <IDCard member={member} />
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8">
              <SectionTitle>Personal information</SectionTitle>
              <div className="mt-5 grid gap-x-6 md:grid-cols-2">
                <FormField label="Full Name"><input required name="fullName" className="form-line" /></FormField>
                <FormField label="Phone Number"><input required name="phone" type="tel" className="form-line" /></FormField>
                <FormField label="Email Address"><input required name="email" type="email" className="form-line" /></FormField>
                <FormField label="Gender"><select required name="gender" defaultValue="" className="form-line"><option value="" disabled>Select gender</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select></FormField>
                <FormField label="State"><input required name="state" className="form-line" /></FormField>
                <FormField label="Local Government Area (LGA)"><input required name="lga" className="form-line" /></FormField>
                <FormField label="Ward"><input required name="ward" className="form-line" /></FormField>
                <FormField label="Community"><input required name="community" className="form-line" /></FormField>
                <FormField label="Polling Unit (PU)"><input required name="pollingUnit" className="form-line" /></FormField>
                <FormField label="Passport Photo"><input required name="photo" type="file" accept="image/*" className="mt-1 block w-full text-sm" /></FormField>
              </div>

              <div className="mt-9 rounded-lg border-2 border-ink p-5">
                <SectionTitle>Membership declaration</SectionTitle>
                <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-700">
                  <input required name="declaration" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-creek" />
                  <span>I hereby register as a member/supporter of the Creek Boi Movement (CBM) and pledge to support the movement&apos;s vision of grassroots development, youth empowerment, good governance, and service to the people.</span>
                </label>
              </div>
              <Button className="mt-7 w-full rounded-md" disabled={busy} type="submit">{busy ? "Submitting…" : "Submit Membership Registration"}</Button>
              {error && <p className="mt-3 text-center text-sm text-red-600">{error}</p>}
            </form>
          )}
        </div>
        <footer className="border-t-4 border-sun bg-ink px-5 py-4 text-center text-xs font-semibold tracking-wide text-white">CREEK BOI MOVEMENT <span className="mx-2 text-sun">•</span> Grassroots Mobilization <span className="mx-2 text-sun">•</span> Community Development <span className="mx-2 text-sun">•</span> Service to the People</footer>
      </div>
    </main>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) { return <p className="inline-block rounded bg-red-700 px-3 py-1 text-sm font-bold uppercase tracking-wide text-white">{children}</p>; }
function FormField({ label, children }: { label: string; children: React.ReactNode }) { return <label className="mb-5 block text-sm font-bold text-ink">{label}: {children}</label>; }
