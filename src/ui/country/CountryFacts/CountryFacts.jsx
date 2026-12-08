export default function CountryFacts({ facts }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="text-sm text-slate-500 dark:text-slate-400">{fact.label}</dt>
          <dd className="text-lg font-semibold text-slate-900 dark:text-slate-100">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
