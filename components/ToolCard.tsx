type ToolCardProps = {
  title: string;
  description: string;
  icon: string;
  href?: string;
  comingSoon?: boolean;
};

export default function ToolCard({
  title,
  description,
  icon,
  href,
  comingSoon = false,
}: ToolCardProps) {
  const classes =
    "rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg";

  if (href && !comingSoon) {
    return (
      <a href={href} className={classes}>
        <div className="text-3xl">{icon}</div>

        <h3 className="mt-4 text-xl font-bold">
          {title}
        </h3>

        <p className="mt-2 text-gray-600">
          {description}
        </p>
      </a>
    );
  }

  return (
    <div className={`${classes} opacity-70`}>
      <div className="text-3xl">{icon}</div>

      <h3 className="mt-4 text-xl font-bold">
        {title}
      </h3>

      <p className="mt-2 text-gray-500">
        {description}
      </p>

      <p className="mt-4 text-sm font-semibold text-yellow-600">
        Coming Soon
      </p>
    </div>
  );
}