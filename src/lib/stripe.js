import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
export const PRICING_LIST_DATA ={
    "seeker_free" : "price_1TgP1X2KoehXIF2gFx92EaAF",
    "seeker_pro" : "price_1TgBfP2KoehXIF2gSppxEGTQ",
    "seeker_premium" : "price_1TgP3X2KoehXIF2grVDwfnLD",
    "recruiter_free" : "price_1TgP672KoehXIF2gyujodPA4",
    "recruiter_pro" : "price_1TgPF82KoehXIF2gh0Whxlje",
    "recruiter_enterprise" : "price_1TgPFM2KoehXIF2gVfUfYXlv"
}