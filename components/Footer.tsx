export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-300 bg-gray-900/95 text-white">
      <div className="mx-auto max-w-5xl px-8 py-10">

        <h3 className="text-2xl font-bold text-white">
          Electrician Headquarters
        </h3>

        <p className="mt-2 text-gray-300">
          The electrician's toolbox. Professional calculators, NEC resources,
          and AI-powered tools built for electricians.
        </p>

        <div className="mt-8 flex flex-wrap gap-6 text-sm">
<a href="/" className="text-gray-300 hover:text-yellow-400">
  Home
</a>

<a href="/calculators" className="text-gray-300 hover:text-yellow-400">
  Calculators
</a>

<a href="/learn" className="text-gray-300 hover:text-yellow-400">
  Learn
</a>

<a href="/about" className="text-gray-300 hover:text-yellow-400">
  About
          </a>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-6 text-sm text-gray-400">
          © {new Date().getFullYear()} Electrician Headquarters. All rights reserved.
        </div>

      </div>
    </footer>
  );
}