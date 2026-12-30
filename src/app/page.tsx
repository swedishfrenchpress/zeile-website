import dynamic from "next/dynamic";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { FAQ } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";

const Widget = dynamic(() =>
  import("@/components/sections/widget").then((m) => m.Widget)
);
const Pairing = dynamic(() =>
  import("@/components/sections/pairing").then((m) => m.Pairing)
);
const MadeForTwo = dynamic(() =>
  import("@/components/sections/made-for-two").then((m) => m.MadeForTwo)
);
const FinalCta = dynamic(() =>
  import("@/components/sections/final-cta").then((m) => m.FinalCta)
);

export default function Home() {
  return (
    <>
      <Header ctaAfter="hero-download" />
      <main>
        <Hero />
        <Widget />
        <Pairing />
        <MadeForTwo />
        <FAQ />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
