import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { StructuresSection } from "@/components/StructuresSection";
import { LinkedListSimulator } from "@/components/LinkedListSimulator";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Header />
      <main id="konten-utama">
        <HeroSection />
        <StructuresSection />
        <LinkedListSimulator />
      </main>
      <Footer />
    </div>
  );
}
