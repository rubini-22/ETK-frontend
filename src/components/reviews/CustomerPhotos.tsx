export function CustomerPhotos() {
  return <div className="grid grid-cols-2 gap-3 md:grid-cols-5">{Array.from({ length: 5 }).map((_, index) => <div key={index} className="aspect-square rounded-lg bg-neutral-beige" />)}</div>;
}
