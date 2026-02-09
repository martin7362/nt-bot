import Link from "next/link";

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-white to-primary-50 py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-primary-600 font-medium uppercase tracking-wider text-sm mb-4">
          The world in words
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 max-w-4xl mx-auto leading-tight">
          Translation & certification
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
          Translation and localization, transcreation or certification — for over 15 years we speak your business language, your clients&apos; and partners&apos; language.
        </p>
        <Link
          href="#contact"
          className="inline-flex items-center px-8 py-4 rounded-lg bg-accent-gold text-white font-semibold hover:bg-amber-600 transition shadow-lg"
        >
          Get a Quote
        </Link>
      </div>
    </section>
  );
}
