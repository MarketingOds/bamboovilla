import Image from "next/image";
import { site } from "@/data/site";

export const metadata = {
  title: "About Us | BambuVilla Infratech LLP",
  description:
    "BambuVilla Infratech LLP—manufacturers of prefabricated bamboo buildings, furniture & interior decoration. Construction & Consultant. Maharashtra.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero — gradient, no image */}
      <section className="hero-bg relative py-16 sm:py-20 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            About {site.shortName}
          </h1>
          <p className="mt-4 text-lg text-white/90">
            {site.name} — Building with nature, for the future.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card order-2 lg:order-1">
            <Image
              src={site.gallery[1].src}
              alt={site.gallery[1].alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              Our Story & Mission
            </h2>
            <div className="mt-6 space-y-4 text-muted leading-relaxed text-sm sm:text-base">
              <p>
                We are manufacturers of <strong className="text-foreground">Prefabricated Bamboo buildings</strong> and construction materials and interior decoration.
              </p>
              <p>
                We create diverse bamboo products tailored to your needs by <strong className="text-foreground">categorizing and organizing bamboo species</strong> by use, and standardizing manufacturing for uniform, precise, high-quality products.
              </p>
              <p>
                <strong className="text-foreground">Introducing Bamboo Elegance for Your Home.</strong> Handcrafted chairs, jhulas, stools and more—strong, long-lasting, budget-friendly, perfect for home, balcony, garden or gifting.
              </p>
            </div>
            <p className="mt-6 text-sm text-muted">
              <strong className="text-foreground">Sectors:</strong> {site.sectors.join(", ")} · <strong className="text-foreground">Location:</strong> {site.contact.state}
            </p>
          </div>
        </div>
      </section>

      <section className="gradient-section-soft py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground text-center">
            Why Bamboo?
          </h2>
          <div className="mt-10 sm:mt-12 grid gap-6 sm:gap-8 sm:grid-cols-3">
            <div className="rounded-2xl bg-card p-6 shadow-card text-center border border-surface/80">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary text-xl">
                🌿
              </div>
              <h3 className="mt-4 font-display font-semibold text-foreground">Sustainable</h3>
              <p className="mt-2 text-sm text-muted">Renewable, low-carbon material for eco-friendly building. #GoNatural #BambooLiving</p>
            </div>
            <div className="rounded-2xl bg-card p-6 shadow-card text-center border border-surface/80">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary text-xl">
                🛡️
              </div>
              <h3 className="mt-4 font-display font-semibold text-foreground">Strong & Durable</h3>
              <p className="mt-2 text-sm text-muted">Treated bamboo ensures longevity and resistance to the elements.</p>
            </div>
            <div className="rounded-2xl bg-card p-6 shadow-card text-center border border-surface/80">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary text-xl">
                ✨
              </div>
              <h3 className="mt-4 font-display font-semibold text-foreground">Natural Beauty</h3>
              <p className="mt-2 text-sm text-muted">Warm, timeless aesthetics that fit any space.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
