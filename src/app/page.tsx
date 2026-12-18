import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { Infrastructure } from "@/components/sections/Infrastructure";
import { Quality } from "@/components/sections/Quality";
import { Industries } from "@/components/sections/Industries";
import { Clients } from "@/components/sections/Clients";
import { Vision } from "@/components/sections/Vision";
import { Contact } from "@/components/sections/Contact";
import { Team } from "@/components/sections/Team";
import { SITE } from "@/lib/constants";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phones.map((p) => p.tel),
  image: `${SITE.url}/images/hero/hero.jpg`,
  address: { "@type": "PostalAddress", streetAddress: "S.No. 31/23, Near Wadekar Industries, Dhayari", addressLocality: "Pune", addressRegion: "Maharashtra", postalCode: "411041", addressCountry: "IN" },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero /><About /><Capabilities /><Infrastructure /><Quality /><Industries /><Clients /><Team /><Vision /><Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
