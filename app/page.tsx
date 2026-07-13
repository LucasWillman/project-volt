import Link from "next/link";

const features = [
  { title: "Electrical Calculators", icon: "⚡" },
  { title: "NEC Resources", icon: "⚡" },
  { title: "Troubleshooting Guides", icon: "⚡" },
  { title: "Apprentice Training", icon: "⚡" },
  { title: "Industrial Maintenance Tools", icon: "⚡" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_45%),linear-gradient(135deg,_#020617_0%,_#0f172a_55%,_#111827_100%)] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-16 sm:px-8 lg:px-12">
        <section className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-300">
            <span className="mr-2 inline-flex h-2.5 w-2.5 rounded-full bg-sky-400" />
            Project Volt
          </div>

          <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            ElectricianHQ
          </h1>

          <p className="mt-6 text-xl font-medium text-sky-300 sm:text-2xl">
            Built by electricians. Designed for electricians.
          </p>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            The electrician's toolbox for the digital age.
          </p>

          <div className="mt-12 w-full max-w-5xl">
            <h2 className="mb-8 text-2xl font-semibold text-white sm:text-3xl">
              Coming Soon
            </h2>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {features.map((feature) => {
                const isCalculators = feature.title === "Electrical Calculators";

                return isCalculators ? (
                  <Link
                    key={feature.title}
                    href="/calculators"
                    className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-left shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-xl text-sky-400">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  </Link>
                ) : (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-left shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-xl text-sky-400">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-slate-400">
          Project Volt • Version 0.0.1
        </footer>
      </div>
    </main>
  );
}
