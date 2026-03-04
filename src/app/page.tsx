import Link from "next/link";
import Image from "next/image";
import { site, services, products } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* Offer strip */}
      <section className="gradient-offer text-white py-2.5 px-4 text-center text-sm font-medium">
        <p>
          <strong>{site.offer}</strong>
          {" · "}
          <a
            href={`https://api.whatsapp.com/send?phone=${site.contact.whatsapp}&text=${encodeURIComponent(site.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:no-underline font-semibold"
          >
            Order now on WhatsApp
          </a>
        </p>
      </section>

      {/* Hero */}
      <section className="hero-bg relative min-h-[82vh] sm:min-h-[85vh] flex items-center justify-center px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            {site.tagline}
          </h1>
          <p className="mt-5 sm:mt-6 text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Prefabricated bamboo buildings, construction materials & interior decoration—strength, durability and natural beauty for every space.
          </p>
          <div className="mt-9 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white text-primary px-6 sm:px-8 py-3.5 font-semibold shadow-soft hover:bg-white/95 transition min-w-[140px]"
            >
              Get a Quote
            </Link>
            <a
              href={`https://api.whatsapp.com/send?phone=${site.contact.whatsapp}&text=${encodeURIComponent(site.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border-2 border-white/80 text-white px-6 sm:px-8 py-3.5 font-semibold hover:bg-white/10 transition min-w-[140px]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us - catchy strip */}
      <section className="border-b border-surface gradient-section-warm py-10 sm:py-12 px-4">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground text-center mb-8 sm:mb-10">
            Why BambuVilla?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
            <div>
              <p className="text-3xl sm:text-4xl mb-2">🌿</p>
              <p className="font-display font-semibold text-foreground">Sustainable</p>
              <p className="text-muted text-sm mt-1">Eco-friendly, renewable bamboo—built to last.</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl mb-2">⚡</p>
              <p className="font-display font-semibold text-foreground">Precision-made</p>
              <p className="text-muted text-sm mt-1">Standardized manufacturing, uniform quality.</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl mb-2">✨</p>
              <p className="font-display font-semibold text-foreground">Natural beauty</p>
              <p className="text-muted text-sm mt-1">Handcrafted for home, office & outdoors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16 lg:px-8" id="services">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground text-center">
          What We Do
        </h2>
        <p className="mt-2 max-w-2xl mx-auto text-muted text-center text-sm sm:text-base">
          Construction, furniture and décor—tailored to your requirements.
        </p>
        <div className="mt-10 sm:mt-12 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <article
              key={i}
              className="overflow-hidden rounded-2xl bg-card shadow-card border border-surface/80 hover:shadow-soft transition"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover transition duration-300 hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-muted text-sm sm:text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Our Products - compact grid, description-only cards, one catalog CTA */}
      <section className="gradient-section-soft py-12 sm:py-16" id="products">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground text-center">
            Our Products
          </h2>
          <p className="mt-2 text-center text-muted text-sm sm:text-base max-w-xl mx-auto">
            Furniture, structures and décor in treated bamboo—strong, durable and natural.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {products.map((product, i) => (
              <article
                key={i}
                className="rounded-2xl bg-card overflow-hidden shadow-card border border-surface/80 hover:shadow-soft transition"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition duration-300 hover:scale-[1.02]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full gradient-btn text-white px-6 py-3 font-semibold transition shadow-soft"
            >
              See all products
            </Link>
            <a
              href={site.links.catalogPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border-2 border-primary text-primary px-6 py-3 font-semibold hover:bg-primary hover:text-white transition"
            >
              Download catalog (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Our Work - single section (no "Gallery" / "Reels" labels) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16 lg:px-8" id="our-work">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground text-center">
          See Our Work
        </h2>
        <p className="mt-2 text-center text-muted text-sm sm:text-base max-w-xl mx-auto">
          Projects and craftsmanship in action.
        </p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="relative aspect-[16/10] sm:aspect-video rounded-xl overflow-hidden bg-foreground shadow-card">
            <Image
              src={site.gallery[0].src}
              alt={site.gallery[0].alt}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
              loading="lazy"
            />
          </div>
          <div className="relative aspect-video rounded-xl overflow-hidden bg-foreground shadow-card">
            <video
              src={site.videoUrl}
              controls
              playsInline
              className="w-full h-full object-cover"
              poster={site.gallery[0].src}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
        <div className="mt-4 sm:mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-card">
              <Image
                src={site.gallery[i].src}
                alt={site.gallery[i].alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, 33vw"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-cta py-12 sm:py-16 px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Ready to build with bamboo?
          </h2>
          <p className="mt-4 text-white/85 text-sm sm:text-base">
            Get a quote for cottages, furniture or décor—we’ll bring your vision to life.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full gradient-btn text-white px-6 sm:px-8 py-3.5 font-semibold transition shadow-soft"
            >
              Contact Us
            </Link>
            <a
              href={`https://api.whatsapp.com/send?phone=${site.contact.whatsapp}&text=${encodeURIComponent(site.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border-2 border-white/60 text-white px-6 py-3.5 font-medium hover:bg-white/10 transition"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
