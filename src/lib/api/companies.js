const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
export const getRecruiterCompany = async (recruiterId) =>{
    const res = await fetch(`${baseUrl}/api/my/companies?recruiterId=${recruiterId}`);
    return res.json()

}