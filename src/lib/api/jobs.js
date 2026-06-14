const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export const getJobs = async() =>{
     const res = await fetch(`${baseUrl}/api/jobs`);
    return res.json()
}

export const getJobById = async(id) =>{
    const res = await fetch(`${baseUrl}/api/jobs/${id}`)
    return res.json()
}
export const getCompanyJobs = async (companyId, status = "active") =>{
    const res = await fetch(`${baseUrl}/api/jobs?companyId=${companyId}&status=${status}`);
    return res.json()

}