import Link from "next/link";

const services = [
  { title: "Translation", desc: "We will help your business be heard, understood and liked!", href: "#" },
  { title: "Translation & editing", desc: "High-end comprehensive translations guaranteed by an expert team.", href: "#" },
  { title: "Proofreading", desc: "Review of translations, correction and verification against specific terminology.", href: "#" },
  { title: "Machine translation editing", desc: "Using a machine translation system and need a partner to help edit it? We have experience!", href: "#" },
  { title: "ICO", desc: "Translation of financial and investment documents. Translations of crypto platforms and blogs.", href: "#" },
  { title: "Transcreation", desc: "Creative interpretation in translations according to cultural specifics, target markets and users.", href: "#" },
  { title: "Interpreting", desc: "Seminar, conference or important international negotiations? We provide real-time translation at the highest professional level.", href: "#" },
  { title: "Certification", desc: "Certification of the authenticity and accuracy of a document.", href: "#" },
  { title: "Localization", desc: "Nova Translate enables you to achieve much more when distributing your software product!", href: "#" },
  { title: "Multilingual pre-press", desc: "DTP, marketing translations, multilingual pre-press, document internationalization.", href: "#" },
  { title: "Translation quality assessment", desc: "Assessment, correction, verification and editing of translations.", href: "#" },
];

export function Services() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Services</h2>
        <p className="text-slate-600 mb-12 max-w-2xl">
          Professional translation and localization services tailored to your needs.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group p-6 bg-white rounded-xl border border-slate-200 hover:border-primary-200 hover:shadow-lg transition"
            >
              <div className="w-10 h-10 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-4 group-hover:bg-primary-200 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12 6a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{service.title}</h3>
              <p className="text-slate-600 text-sm">{service.desc}</p>
              <span className="inline-flex items-center mt-3 text-primary-600 text-sm font-medium group-hover:underline">
                Learn more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="#" className="text-accent-navy font-semibold hover:underline">
            View all services
          </Link>
        </div>
      </div>
    </section>
  );
}
