'use server'

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
export const createSubscriptions = async(subInfo) =>{
    const res = await fetch(`${baseUrl}/api/subscriptions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(subInfo)
    })
   return res.json()
}