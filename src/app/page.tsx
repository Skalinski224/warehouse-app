import { supabase } from '@/lib/supabaseClient';

export default async function Home() {
  const { data: materials, error } = await supabase
    .from('materials')
    .select('name, base_quantity, current_quantity')
    .order('name');

  if (error) return <pre>DB error: {error.message}</pre>;

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Materiały</h1>
      <ul className="space-y-2">
        {materials?.map((m) => (
          <li key={m.name} className="border p-3 rounded">
            <div className="font-medium">{m.name}</div>
            <div className="text-sm text-gray-400">
              baza: {m.base_quantity} | stan: {m.current_quantity}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
