export function AdminTable({ title, rows }: { title: string; rows: string[][] }) {
  return <div className="rounded-lg bg-neutral-beige p-5"><h2 className="mb-4 font-heading text-2xl text-primary">{title}</h2><div className="overflow-x-auto"><table className="w-full text-left text-sm"><tbody>{rows.map((row) => <tr key={row.join('-')} className="border-t border-neutral-beige">{row.map((cell) => <td key={cell} className="py-3 pr-4">{cell}</td>)}</tr>)}</tbody></table></div></div>;
}
