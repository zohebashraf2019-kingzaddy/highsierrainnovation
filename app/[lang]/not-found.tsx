import Link from "next/link";

export default function NotFound() {
  return (
    <section className="blueprint-dark flex min-h-[80vh] items-center bg-obsidian pt-20 text-white">
      <div className="container-x">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-5xl font-semibold md:text-7xl">Page not found.</h1>
        <p className="mt-4 text-white/60">Página no encontrada.</p>
        <div className="mt-10 flex gap-6 text-sm font-semibold uppercase tracking-[0.18em]">
          <Link href="/" className="text-copper hover:text-copper-light">Home →</Link>
          <Link href="/es" className="text-copper hover:text-copper-light">Inicio →</Link>
        </div>
      </div>
    </section>
  );
}
