import Stripe from "stripe";

const stripeSecretKey =
  process.env.STRIPE_SECRET_KEY_LIVE ||
  process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  throw new Error("Stripe secret key is missing");
}

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: "2022-11-15",
});