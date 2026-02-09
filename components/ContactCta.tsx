import Link from "next/link";

export function ContactCta() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-accent-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold mb-6">
          Ready to turn your vision for a successful business into reality?
        </h2>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
          Get to know our services and benefit from our expert knowledge and professionalism.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#services"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-white text-accent-navy font-semibold hover:bg-slate-100 transition"
          >
            Learn more
          </Link>
          <a
            href="mailto:office@novatranslate.com"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg border-2 border-white text-white font-semibold hover:bg-white hover:text-accent-navy transition"
          >
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
}
