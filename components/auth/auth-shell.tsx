export function AuthShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="shell py-10 md:py-16">
      <div className="mx-auto max-w-md overflow-hidden rounded-xl border border-line bg-surface shadow-raised">
        <div className="blueprint border-b border-line bg-brand-tint p-6 text-center">
          <h1 className="text-2xl font-black">{title}</h1>
          <p className="text-sm text-muted">{description}</p>
        </div>
        <div className="space-y-4 p-6">{children}</div>
      </div>
    </div>
  );
}
