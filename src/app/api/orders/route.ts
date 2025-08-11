import { orders } from "@/lib/orders";
export async function GET() { return Response.json(orders); }
