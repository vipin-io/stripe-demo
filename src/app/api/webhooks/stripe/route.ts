export const runtime = "nodejs";
import Stripe from "stripe";
import { addOrder } from "@/lib/orders";

export async function POST(req: Request) {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-07-30.basil" });
    const sig = req.headers.get("stripe-signature")!;
    const body = await req.text();

    try {
        const evt = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);

        if (evt.type === "checkout.session.completed") {
            const s = evt.data.object as Stripe.Checkout.Session;
            const piId = s.payment_intent as string;
            // get the latest charge for this payment intent
            const { data } = await stripe.charges.list({ payment_intent: piId, limit: 1 });
            const charge = data[0];
            addOrder({
                id: evt.id,
                session_id: s.id,
                email: s.customer_details?.email ?? charge?.billing_details?.email ?? null,
                amount: (s.amount_total ?? 0),
                currency: (s.currency ?? "usd"),
                receipt_url: charge?.receipt_url ?? undefined,
                created: evt.created * 1000,
            });
            console.log("✅ stored order for session", s.id);
        }
        return new Response("ok");
    } catch (e: any) {
        console.error("❌ webhook error:", e.message);
        return new Response("bad signature", { status: 400 });
    }
}
