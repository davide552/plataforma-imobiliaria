interface DashboardHeaderProps {
  title: string;
  description?: string;
}

export function DashboardHeader({ title, description }: DashboardHeaderProps) {
  return (
    <div className="border-b border-zinc-200 bg-white px-5 py-6 lg:px-8">
      <h1 className="text-xl font-semibold text-zinc-900">{title}</h1>
      {description && (
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-zinc-500">
          {description}
        </p>
      )}
    </div>
  );
}
