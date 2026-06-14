const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
export const getPlanById = async(planId) =>{
    const res = await fetch(`${baseUrl}/api/plans?plan_id=${planId}`)
    return res.json()
}