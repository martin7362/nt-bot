import Link from "next/link";

export function CaseStudies() {
  return (
    <section className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Case studies</h2>
        <p className="text-slate-600 mb-12 max-w-2xl">
          See how we help businesses succeed with translation and localization.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Link
              key={i}
              href="#"
              className="group block p-6 bg-white rounded-xl border border-slate-200 hover:border-primary-200 hover:shadow-lg transition"
            >
              <div className="w-12 h-12 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-4 group-hover:bg-primary-200 transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Case study {i}</h3>
              <p className="text-slate-600 text-sm">
                How we helped a client expand into new markets with professional localization.
              </p>
              <span className="inline-flex items-center mt-3 text-primary-600 text-sm font-medium group-hover:underline">
                Read more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="#" className="text-accent-navy font-semibold hover:underline">
            View all case studies
          </Link>
        </div>
      </div>
    </section>
  );
}
