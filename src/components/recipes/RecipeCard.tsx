import { Clock } from 'lucide-react';

export function RecipeCard({ slug, name, nameTamil, time, difficulty }: { slug: string; name: string; nameTamil: string; time: string; difficulty: string }) {
  return (
    <article id={slug} className="rounded-lg bg-neutral-beige p-5 shadow-sm">
      <div className="aspect-video rounded-md bg-neutral-beige" />
      <h3 className="mt-4 font-bold text-primary">{name}</h3>
      <p className="text-sm text-neutral-brown">{nameTamil}</p>
      <p className="mt-3 flex items-center gap-2 text-sm"><Clock className="h-4 w-4" /> {time} - {difficulty}</p>
    </article>
  );
}
