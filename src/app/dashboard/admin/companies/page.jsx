import CompaniesTable from "@/components/dashboard/CompaniesTable";
import { getCompanies } from "@/lib/api/companies";


export default async function AdminCompaniesPage() {
  const companies = await getCompanies();

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Company Approvals</h1>
        <p className="text-default-500">
          Total Companies: {companies.length}
        </p>
      </div>

      <CompaniesTable companies={companies} />
    </div>
  );
}