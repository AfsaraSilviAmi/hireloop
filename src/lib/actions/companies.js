'use server'

import { revalidatePath } from "next/cache"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
export const createCompany = async(newCompanyData) =>{
    const res = await fetch(`${baseUrl}/api/companies`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newCompanyData)
    })
   return res.json()
}

export const updateCompany = async(id, data)=>{
    const res = await fetch(`${baseUrl}/api/companies/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    const result = await res.json()
    revalidatePath("/dashboard/admin/companies")
   return result

}