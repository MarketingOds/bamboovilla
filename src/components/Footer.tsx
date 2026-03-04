import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${site.contact.whatsapp}&text=${encodeURIComponent(site.whatsappMessage)}`;

  return (
    <footer className="gradient-cta text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-semibold text-white">{site.name}</p>
            <p className="mt-2 text-sm text-white/85 leading-relaxed">
              {site.description.slice(0, 100)}…
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-white/90 uppercase tracking-wider">Quick Links</p>
            <ul className="mt-3 space-y-2">
              <li><Link href="/" className="text-sm text-white/85 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/products" className="text-sm text-white/85 hover:text-white transition-colors">Products</Link></li>
              <li><Link href="/about" className="text-sm text-white/85 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-white/85 hover:text-white transition-colors">Contact</Link></li>
              <li>
                <a href={site.links.catalogPdf} target="_blank" rel="noopener noreferrer" className="text-sm text-white/85 hover:text-white transition-colors">
                  Catalog (PDF)
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-white/90 uppercase tracking-wider">Contact</p>
            <ul className="mt-3 space-y-1.5 text-sm text-white/85">
              <li><a href={`tel:${site.contact.phone}`} className="hover:text-white transition-colors">{site.contact.phone}</a></li>
              <li><a href={`mailto:${site.contact.email}`} className="hover:text-white transition-colors">{site.contact.email}</a></li>
              <li>{site.contact.address}</li>
              <li>{site.contact.state}</li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-white/90 uppercase tracking-wider">Connect</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white transition-colors">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.links.bamboosahihai} target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white transition-colors">
                  BambooSahiHai
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-white/20 text-center text-sm text-white/75">
          © {currentYear} {site.name}. All rights reserved. #GoNatural #BambooLiving
        </div>
      </div>
    </footer>
  );
}
