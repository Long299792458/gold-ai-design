interface FeatureCardProps {
  number: string;
  title: string;
  description: string;
}

export default function FeatureCard({
  number,
  title,
  description,
}: FeatureCardProps) {
  return (
    <article className="rounded-2xl border border-stone-800 bg-stone-900/70 p-6 transition hover:-translate-y-1 hover:border-amber-400/40">
      <p className="text-sm font-semibold text-amber-400">{number}</p>

      <h2 className="mt-4 text-xl font-semibold text-stone-100">
        {title}
      </h2>

      <p className="mt-3 leading-7 text-stone-400">
        {description}
      </p>
    </article>
  );
}