export function HonestyBanner({ children }: { children: string }) {
  return (
    <div className="honesty" role="status">
      <span className="honesty-mark">Note</span>
      <p>{children}</p>
    </div>
  );
}
