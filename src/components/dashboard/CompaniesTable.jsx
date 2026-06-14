"use client";

import { Table, Chip } from "@heroui/react";
import Image from "next/image";
import CompanyActions from "./CompanyActions";

export default function CompaniesTable({ companies }) {
  return (
    <Table aria-label="Company approvals table">
      <Table.ScrollContainer>
        <Table.Content>
          <Table.Header>
            <Table.Column isRowHeader>COMPANY</Table.Column>
            <Table.Column>INDUSTRY</Table.Column>
            <Table.Column>LOCATION</Table.Column>
            <Table.Column>EMPLOYEES</Table.Column>
            <Table.Column>JOB COUNT</Table.Column>
            <Table.Column>STATUS</Table.Column>
            <Table.Column>DATE SUBMITTED</Table.Column>
            <Table.Column>ACTIONS</Table.Column>
          </Table.Header>

          <Table.Body>
            {companies.length === 0 ? (
              <Table.Row>
                <Table.Cell>No companies found</Table.Cell>
                <Table.Cell />
                <Table.Cell />
                <Table.Cell />
                <Table.Cell />
                <Table.Cell />
                <Table.Cell />
              </Table.Row>
            ) : (
              companies.map((company) => (
                <Table.Row key={company._id}>
                  <Table.Cell>
                    <div className="flex items-center gap-3">
                      <Image
                        src={company.logoUrl}
                        alt={company.companyName}
                        width={500}
                        height={500}
                        className="h-10 w-10 rounded-lg object-cover"
                      />

                      <div>
                        <p className="font-medium">
                          {company.companyName}
                        </p>

                        <p className="text-xs text-default-500">
                          {company.website}
                        </p>
                      </div>
                    </div>
                  </Table.Cell>

                  <Table.Cell className="capitalize">
                    {company.industry}
                  </Table.Cell>

                  <Table.Cell>
                    {company.location}
                  </Table.Cell>

                  <Table.Cell>
                    {company.employeeCount}
                  </Table.Cell>
                  <Table.Cell>
                    {company.jobCount}
                  </Table.Cell>

                  <Table.Cell>
                    <Chip
                      size="sm"
                      variant="flat"
                      color={
                        company.status === "Approved"
                          ? "success"
                          : company.status === "Rejected"
                          ? "danger"
                          : "warning"
                      }
                    >
                      {company.status}
                    </Chip>
                  </Table.Cell>

                  <Table.Cell>
                    {new Date(
                      company.createdAt
                    ).toLocaleDateString()}
                  </Table.Cell>

                  <Table.Cell>
                    <CompanyActions company={company} />
                  </Table.Cell>
                </Table.Row>
              ))
            )}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
}