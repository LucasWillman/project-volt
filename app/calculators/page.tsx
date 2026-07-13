import Link from "next/link";

const calculators = [
  { title: "Ohm's Law Calculator", href: "/calculators/ohms-law", comingSoon: false },
  { title: "Voltage Drop Calculator", href: "/calculators", comingSoon: true },
  { title: "Conduit Fill Calculator", href: "/calculators", comingSoon: true },
  { title: "Box Fill Calculator", href: "/calculators", comingSoon: true },
  { title: "Transformer Calculator", href: "/calculators", comingSoon: true },
];

export default function CalculatorsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12">
      <div className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-500">
          Electrical Calculators
        </p>
        <h1 className="mt-2 text-4xl font-bold text-gray-900 sm:text-5xl">
          Electrical Calculators
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-gray-600">
          Choose a calculator below.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {calculators.map((calculator) => {
          const cardClasses =
            "group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md";

          return calculator.comingSoon ? (
            <div key={calculator.title} className={cardClasses}>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-2xl text-yellow-500">
                ⚡
              </div>
              <h2 className="text-xl font-semibold text-gray-900">{calculator.title}</h2>
              <p className="mt-3 text-sm text-gray-600">Coming Soon</p>
            </div>
          ) : (
            <Link key={calculator.title} href={calculator.href} className={cardClasses}>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-2xl text-yellow-500">
                ⚡
              </div>
              <h2 className="text-xl font-semibold text-gray-900">{calculator.title}</h2>
              <p className="mt-3 text-sm text-gray-600">Open calculator</p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}