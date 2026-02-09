const languages = [
  "English", "German", "Italian", "French", "Russian", "Spanish",
  "Croatian", "Czech", "Swedish", "Chinese", "Arabic", "Hindi",
];

export function Languages() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
          Some of the languages we work with
        </h2>
        <div className="flex flex-wrap gap-3 mt-8">
          {languages.map((lang) => (
            <span
              key={lang}
              className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-medium hover:bg-primary-100 hover:text-primary-800 transition"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
