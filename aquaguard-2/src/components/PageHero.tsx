interface PageHeroProps {
  title: string;
  subtitle?: string;
  badge?: string;
}

export default function PageHero({ title, subtitle, badge }: PageHeroProps) {
  return (
    <section className="gradient-hero pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {badge && (
          <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-cyan-accent/10 text-cyan-light border border-cyan-accent/20 animate-fade-in">
            {badge}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight animate-fade-in-delay-1">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-sky-light/70 max-w-2xl mx-auto leading-relaxed animate-fade-in-delay-2">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
