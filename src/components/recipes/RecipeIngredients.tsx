export function RecipeIngredients({ items }: { items: string[] }) {
  return <ul className="grid gap-2">{items.map((item) => <li key={item} className="rounded-md bg-neutral-cream p-3">{item}</li>)}</ul>;
}
