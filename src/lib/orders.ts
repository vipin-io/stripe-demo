export type Order = {
  id: string; email?: string | null; amount: number; currency: string;
  receipt_url?: string; created: number; session_id: string;
};
export const orders: Order[] = [];
export function addOrder(o: Order) {
  if (!orders.find(x => x.id === o.id)) orders.unshift(o); // idempotent-ish
}
