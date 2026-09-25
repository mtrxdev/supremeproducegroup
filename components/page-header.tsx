export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="max-w-[65ch]">
      <p className="eyebrow text-field">{eyebrow}</p>
      <h1 className="page-title mt-3">{title}</h1>
      <p className="lede mt-5 text-muted">{lede}</p>
    </header>
  );
}
