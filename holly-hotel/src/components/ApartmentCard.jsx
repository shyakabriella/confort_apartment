export default function ApartmentCard({ unit }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl shadow-sm">
      <img
        src={unit.img}
        alt={unit.name}
        className="h-72 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent" />
      <div className="absolute inset-0 border border-transparent group-hover:border-gold/50 rounded-2xl transition-colors duration-500" />
      <div className="absolute bottom-0 p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-xs uppercase tracking-wide text-gold-soft">{unit.category}</p>
        <h3 className="font-display text-xl font-semibold text-cream">{unit.name}</h3>
        <p className="text-sm text-cream/75">
          {unit.size} &middot; From ${unit.price.toFixed(2)}/night
        </p>
      </div>
    </div>
  );
}
