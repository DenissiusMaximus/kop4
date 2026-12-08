import KpiCard from '../../components/KpiCard/KpiCard.jsx';

export default function KpiRow({ items }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <KpiCard key={item.id} title={item.title} value={item.value} change={item.change} tone={item.tone} />
      ))}
    </div>
  );
}
