import Link from "next/link";

export function About() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
            Communication — key to success
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-8">
            For us, linguistics is a passion and we approach every translation project with depth and care. Over 15 years we have completed more than 10,000 projects and have over 250 clients.
          </p>
          <Link
            href="#services"
            className="inline-flex items-center text-accent-navy font-semibold hover:underline"
          >
            Learn more
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
