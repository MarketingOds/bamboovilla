import Image from "next/image";
import Link from "next/link";
import { site, products } from "@/data/site";

export const metadata = {
  title: "Our Products | BambuVilla Infratech LLP",
  description:
    "Bamboo furniture, prefabricated structures and home décor—chairs, jhulas, cottages, gazebos, wall panels. Treated bamboo for strength and durability.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero — same as About / Contact */}
      <section className="hero-bg relative py-16 sm:py-20 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Our Products
          </h1>
          <p className="mt-4 text-lg text-white/90">
            Furniture, structures and décor in treated bamboo.
          </p>
        </div>
      </section>

      {/* Intro + single catalog CTA */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-12 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            From chairs, jhulas and stools to cottages, gazebos and wall panels—all made with treated bamboo for strength, durability and natural beauty. View the full catalog for details and pricing.
          </p>
          <a
            href={site.links.catalogPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-full gradient-btn text-white px-6 py-3 font-semibold transition shadow-soft"
          >
            Download catalog (PDF)
          </a>
        </div>
      </section>

      {/* Product cards — best design, description only */}
      <section className="gradient-section-soft py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {products.map((product, i) => (
              <article
                key={i}
                className="rounded-2xl bg-card overflow-hidden shadow-card border border-surface/80 hover:shadow-soft hover:border-primary/20 transition duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition duration-500 hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-muted text-sm sm:text-base leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-12 lg:px-8">
        <div className="rounded-2xl bg-card border border-surface/80 p-8 sm:p-10 text-center shadow-card">
          <p className="font-display text-lg font-semibold text-foreground">
            Need a custom order or quote?
          </p>
          <p className="mt-2 text-muted text-sm sm:text-base">
            Get in touch for pricing, dimensions and delivery.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full gradient-btn text-white px-6 py-3 font-semibold transition shadow-soft"
            >
              Contact Us
            </Link>
            <a
              href={site.links.catalogPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border-2 border-primary text-primary px-6 py-3 font-semibold hover:bg-primary hover:text-white transition"
            >
              View catalog (PDF)
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
