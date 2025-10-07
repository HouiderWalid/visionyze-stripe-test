/**
 * TODO:
 * - Initialiser le client Stripe avec STRIPE_SECRET_KEY
 * - Utiliser la version d'API stable
 */
import Stripe from "stripe";
import process from "node:process";

const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2025-09-30.clover' as any,
});

export default stripeInstance;
