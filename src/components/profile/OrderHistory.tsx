export function OrderHistory() {
  return <div className="profile-panel grid gap-3">{['ETK-2026-001', 'ETK-2026-002'].map((id) => <div key={id} className="grid gap-2 rounded-lg border border-gold/25 bg-neutral-cream/70 p-4 md:grid-cols-5"><strong>{id}</strong><span>17 May 2026</span><span className="text-primary">Packed</span><span>₹648</span><a href="/track-order" className="font-bold text-spice-red">View Details</a></div>)}</div>;
}
