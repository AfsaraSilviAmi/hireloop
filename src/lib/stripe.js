import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const PLAN_PRICE_ID = {
    'seeker_pro' : 'price_1TgrXz6wzjoNLJdPi1ChNkHg',
    'seeker_premium' : 'price_1Tgs2F6wzjoNLJdPI0jJPelb',
    'recruiter_growth' : 'price_1Tgs4r6wzjoNLJdPHr5kvoAf',
    'recruiter_enterprise' : 'price_1Tgs5i6wzjoNLJdPuqIa99WI'
}