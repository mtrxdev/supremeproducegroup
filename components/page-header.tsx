export function PageHeader({ title, lede }: { title: string; lede: string }) {
  return (
    <header className="max-w-[65ch]">
      <h1 className="page-title">{title}</h1>
      <p className="lede mt-5 text-muted-foreground">{lede}</p>
    </header>
  );
}
