export default function ServiceCard({ title, desc }) {
  return (
    <div className="relative grad-card rounded-2xl border bg-white p-6 shadow-sm hover:shadow-lg transition">
      <h3 className="mt-1 font-semibold text-lg">{title}</h3>
      <p className="mt-2 text-gray-600 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
