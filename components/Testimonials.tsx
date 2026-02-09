const testimonials = [
  {
    quote:
      "When we opened our office in Bulgaria, we needed to localize our corporate website. We made several inquiries to different companies, but one stood out strongly — not with price or speed, but with professional attitude and solving every problem we encountered. We got a competitive price and a lot of added value.",
    company: "SoftOne",
  },
  {
    quote:
      "We work with Nova Translate on several language projects and recently completed one of our corporate sites. We were extremely satisfied with their professional attitude. The work was extensive and dynamic; we changed the content quite often, but Nova Translate did great and always managed to control the quality of the translation.",
    company: "Eurolease",
  },
  {
    quote:
      "We often rely on the services of Nova Translate and have always been satisfied with the end product. We have both technical and financial documents that need to be translated into different languages. Nova Translate is a partner you can always count on.",
    company: "VM Finance Group",
  },
  {
    quote:
      "We have been working with Nova Translate for 10 years and are extremely satisfied with the services, customer care and ability to find a solution to every problem related to translations in various languages. We have translated into Chinese, English, German, French and many other languages.",
    company: "Walltopia",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">What our clients say</h2>
        <p className="text-slate-600 mb-12 max-w-2xl">
          Trusted by businesses worldwide for professional translation and localization.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t) => (
            <blockquote
              key={t.company}
              className="p-6 lg:p-8 bg-slate-50 rounded-xl border-l-4 border-accent-gold"
            >
              <p className="text-slate-700 leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
              <footer className="font-semibold text-accent-navy">{t.company}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
