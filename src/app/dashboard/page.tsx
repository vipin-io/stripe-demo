export const dynamic = "force-dynamic";
type Order = { id:string; email?:string|null; amount:number; currency:string; receipt_url?:string; created:number; session_id:string; };

export default async function Dashboard() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/orders`, { cache: "no-store" });
  const data = (await res.json()) as Order[];
  return (
    <main className="p-8">
      <h1 className="text-2xl mb-4">Recent Orders</h1>
      <div className="space-y-2">
        {data.map(o => (
          <div key={o.id} className="border p-3 rounded">
            <div>{o.email ?? "—"} · {(o.amount/100).toFixed(2)} {o.currency.toUpperCase()}</div>
            <div className="text-sm opacity-70">Session: {o.session_id}</div>
            {o.receipt_url && <a className="underline text-sm" href={o.receipt_url} target="_blank">Stripe receipt</a>}
          </div>
        ))}
        {data.length === 0 && <div>No orders yet.</div>}
      </div>
    </main>
  );
}
