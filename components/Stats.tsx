const stats = [
  { value: "15", label: "Years of experience" },
  { value: "10,000+", label: "Projects" },
  { value: "350+", label: "Satisfied clients" },
  { value: "75,000", label: "Pages per year" },
];

export function Stats() {
  return (
    <section className="py-12 lg:py-16 bg-accent-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-accent-gold mb-2">
                {stat.value}
              </p>
              <p className="text-slate-300 text-sm sm:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
