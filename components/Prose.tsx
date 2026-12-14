export default function Prose({ sections }: { sections: { h: string; p: string[] }[] }) {
  return (
    <div className="max-w-3xl space-y-10">
      {sections.map((s) => (
        <section key={s.h}>
          <h2 className="font-display text-2xl font-semibold">{s.h}</h2>
          {s.p.map((x) => (
            <p key={x} className="mt-4 leading-relaxed text-slate">
              {x}
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}
