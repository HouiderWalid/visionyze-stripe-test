import {NextRequest, NextResponse} from "next/server";
import * as process from "node:process";
import {prisma} from "@lib/prisma";
import stripeInstance from "@lib/stripe.ts";

export const config = {
    api: {
        bodyParser: false, // only for this route
    }
};

/**
 * TODO:
 * - Vérifier la signature Stripe (STRIPE_WEBHOOK_SECRET)
 * - Gérer checkout.session.completed
 * - Enregistrer en base (Payment) en idempotence (upsert par stripeSessionId)
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {

    try {

        const stripeSignature = req.headers.get('stripe-signature')
        if (!stripeSignature) {
            return NextResponse.json({error: 'Missing Stripe Signature'}, {status: 400})
        }

        const paymentEvent = stripeInstance.webhooks.constructEvent(
            Buffer.from(await req.arrayBuffer()),
            stripeSignature,
            process.env.STRIPE_WEBHOOK_SECRET!
        )

        switch (paymentEvent.type) {
            case "checkout.session.completed":
                await prisma.payment.upsert({
                    where: {stripeSessionId: paymentEvent.data.object.id},
                    update: {},
                    create: {
                        status: paymentEvent.data.object.status ?? 'unknown',
                        amount: paymentEvent.data.object.amount_total ?? 0,
                        currency: paymentEvent.data.object.currency ?? 'eur',
                        stripeSessionId: paymentEvent.data.object.id,
                        customerEmail: paymentEvent.data.object.customer_details?.email
                    }
                })
        }

        return NextResponse.json({message: "Payment completed successfully."}, {status: 200})
    } catch (e:any) {
        return NextResponse.json({error: e.message}, {status: 500})
    }
}
