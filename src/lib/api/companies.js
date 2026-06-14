import { getUserSession } from "../core/session";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export const getCompanies = async() =>{
     const res = await fetch(`${baseUrl}/api/companies`);
    return res.json()

}
export const getRecruiterCompany = async (recruiterId) =>{
    const res = await fetch(`${baseUrl}/api/my/companies?recruiterId=${recruiterId}`);
    return res.json()

}

export const getLoggedInRecruiterCompany = async() =>{
    const user = await getUserSession()
    return getRecruiterCompany(user?.id)
}