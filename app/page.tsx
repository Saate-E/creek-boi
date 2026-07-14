import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, MapPin, Users } from "lucide-react";
import { CountUp } from "@/components/count-up";

const leaders = [
  { name: "Amina Okoro", role: "Community Lead", image: "/team%201.jpg" },
  {
    name: "Peter Obi",
    role: "NDC Presidential Candidate",
    image: "/team%202.jfif",
  },
  {
    name: "Rabiu Musa Kwankwaso",
    role: "NDC Vice Presidential Candidate",
    image: "/team%203.jfif",
  },
  {
    name: "Henry Seriake Dickson",
    role: "NDC National Leader",
    image: "/team%204.jfif",
  },
];
export default function Home() {
  return (
    <main>
      <section className="hero-grid px-6 py-24 text-white md:py-36">
        <div className="mx-auto max-w-6xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[.25em] text-sun">
            Creek Boi Movement
          </p>
          <h1 className="max-w-3xl font-display text-5xl leading-[.94] md:text-7xl">
            United for <em className="text-sun">Service.</em>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-200">
            A youth-driven grassroots movement building stronger, kinder
            communities—one act of service at a time.
          </p>
          <Link
            href="/registration"
            className="mt-9 inline-flex items-center rounded-full bg-sun px-6 py-3 font-bold text-ink hover:bg-white"
          >
            Join the movement <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
      <section className="bg-ink px-6 py-12 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 text-center md:grid-cols-3">
          <div>
            <Users className="mx-auto mb-3 text-sun" />
            <p className="font-display text-4xl">
              <CountUp value={1250} />
            </p>
            <p className="mt-1 text-sm text-slate-300">Members registered</p>
          </div>
          <div>
            <MapPin className="mx-auto mb-3 text-sun" />
            <p className="font-display text-4xl">
              <CountUp value={18} suffix="" />
            </p>
            <p className="mt-1 text-sm text-slate-300">States covered</p>
          </div>
          <div>
            <HeartHandshake className="mx-auto mb-3 text-sun" />
            <p className="font-display text-4xl">
              <CountUp value={42} />
            </p>
            <p className="mt-1 text-sm text-slate-300">Projects completed</p>
          </div>
        </div>
      </section>
      <section className="dot-pattern px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-creek">
              Our story
            </p>
            <h2 className="mt-3 font-display text-4xl">
              Where commitment meets community.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              CBM brings together young people who see service as a way of life.
              We mobilize volunteers, grow leaders and deliver practical change
              where it is needed most.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center font-semibold text-creek"
            >
              Discover our mission <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-3xl bg-creek p-8 text-white">
            <p className="font-display text-3xl">
              “Service is how we show up for each other.”
            </p>
            <p className="mt-6 text-sm text-white/70">— The CBM Promise</p>
          </div>
        </div>
      </section>
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-creek">
                In action
              </p>
              <h2 className="mt-2 font-display text-4xl">Movement moments</h2>
            </div>
            <Link href="/gallery" className="text-sm font-semibold text-creek">
              View gallery →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              "photo-1488521787991-ed7bbaae773c",
              "photo-1469571486292-0ba58a3f068b",
              "photo-1542810634-71277d95dcbb",
            ].map((id, i) => (
              <div
                key={id}
                className="relative h-64 overflow-hidden rounded-2xl"
              >
                <Image
                  src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`}
                  alt={`CBM community activity ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-slate-100 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold uppercase tracking-widest text-creek">
            The people
          </p>
          <h2 className="mt-2 font-display text-4xl">
            Members of the movement
          </h2>
          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-4 sm:max-w-none md:grid-cols-2 lg:grid-cols-4">
            {leaders.map((person) => (
              <article
                key={person.name}
                className="w-full overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-lg">{person.name}</h3>
                  <p className="mt-1 text-sm text-creek">{person.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
