import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { About, Booking, Hero, Pricing, Process, Reviews, Services, Store } from "@/components/HomeSections";
import { RevealObserver } from "@/components/RevealObserver";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Store />
        <Process />
        <Pricing />
        <Reviews />
        <Booking />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
