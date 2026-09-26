export function PageHeader({ title, lede }: { title: string; lede: string }) {
  return (
    <header className="page-hero">
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
    </header>
  );
}
