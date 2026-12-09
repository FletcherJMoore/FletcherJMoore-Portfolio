export default function PageHeader({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <header className="site-shell page-header">
      <h1>{title}</h1>
      {intro && <p>{intro}</p>}
    </header>
  );
}
