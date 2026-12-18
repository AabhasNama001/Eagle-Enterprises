import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const leaders = [
  {
    name: "Mahesh Sigarkanti",
    role: "MD",
    image: "/images/team/mahesh.png",
  },
  {
    name: "Prakash Sigarkanti",
    role: "CEO",
    image: "/images/team/brother.png",
  },
];

export function Team() {
  return (
    <section id="team" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our Leadership"
            title="Meet the team behind Eagle Enterprises."
            intro="Leadership focused on precision, integrity and long-term engineering partnerships."
          />
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-68 grid-cols-1 gap-5 sm:max-w-xl sm:grid-cols-2 sm:gap-8 md:max-w-2xl md:gap-12 lg:max-w-3xl lg:gap-16 xl:max-w-4xl xl:gap-20">
          {leaders.map((leader, index) => (
            <Reveal key={leader.role} delay={index * 0.12}>
              <article className="group overflow-hidden border border-navy/10 bg-white shadow-[0_16px_40px_rgba(16,28,44,0.08)]">
                <div className="relative aspect-4/4 overflow-hidden bg-navy/5 sm:aspect-4/5">
                  <Image
                    src={leader.image}
                    alt={`${leader.role} placeholder photo`}
                    fill
                    sizes="(min-width:640px) 40vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="border-t-4 border-ember p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-ember">{leader.role}</p>
                  <h3 className="mt-2 font-display text-xl font-bold text-navy sm:text-2xl">{leader.name}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
