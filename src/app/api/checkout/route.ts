import {NextRequest, NextResponse} from "next/server";
import stripeInstance from "@lib/stripe.ts";


/**
 * TODO:
 * - Créer une session Stripe Checkout côté serveur
 * - Rediriger l'utilisateur vers l'URL de paiement
 * - Utiliser STRIPE_PRICE_ID si fourni, sinon un prix inline 19.99 EUR
 */
export async function POST(_req: NextRequest) {
    // TODO: implémenter l'appel Stripe

    try {

        let priceId = process.env.STRIPE_PRICE_ID
        if (!priceId) {
            const price = await stripeInstance.prices.create({
                currency: "EUR",
                unit_amount: 1999,
                product_data: {
                    name: 'Pack Visionyze',
                }
            })
            priceId = price.id
        }

        const session = await stripeInstance.checkout.sessions.create({
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                }
            ],
            mode: 'payment',
            success_url: process.env.NEXT_PUBLIC_APP_URL + '/success',
            cancel_url: process.env.NEXT_PUBLIC_APP_URL + '/cancel'
        })

        return NextResponse.redirect(session.url!, {status: 303});
    }catch (e:any) {
        return NextResponse.json({error: e.message}, {status: 500})
    }
}
