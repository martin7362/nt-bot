import Link from "next/link";

const footerLinks = {
  company: [
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Blog", href: "#" },
    { label: "Terms", href: "#" },
  ],
  contact: [
    { label: "Sofia Office", sub: "32 Cherni Vrah Blvd, Office 2", email: "office@novatranslate.com", tel: "+359 877 750 460" },
    { label: "Shumen", sub: "54 Tsar Ivan Alexander St", email: "shumen@novatranslate.com", tel: "+359 898 715 381" },
    { label: "Varna", sub: "106 Vladislav Varnenchik Blvd", email: "varna@novatranslate.com", tel: "+359 898 715 381" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Nova Translate</h3>
            <p className="text-sm max-w-xs">
              Translation and localization, transcreation or certification — we speak your business language and your clients&apos; language.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Links</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-4">
              {footerLinks.contact.map((office) => (
                <li key={office.label}>
                  <p className="text-white font-medium">{office.label}</p>
                  <p className="text-sm">{office.sub}</p>
                  <a href={`mailto:${office.email}`} className="text-sm hover:text-white transition">{office.email}</a>
                  <br />
                  <a href={`tel:${office.tel.replace(/\s/g, "")}`} className="text-sm hover:text-white transition">{office.tel}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-700 text-center text-sm">
          © {new Date().getFullYear()} Nova Translate. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
