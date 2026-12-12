interface PlaceholderPageProps {
  title: string;
  description: string;
}

export default function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <section className="placeholder-page">

      <span className="brand-year">
        GALLETO'S MOTORSPORT
      </span>

      <h1>{title}</h1>

      <p>{description}</p>

    </section>
  );
}
