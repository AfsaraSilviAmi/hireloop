"use client";

import { Table, Chip } from "@heroui/react";

export default function ApplicationTable({ jobs = [] }) {
  return (
    <div className="p-5">
      <div className="mb-3 font-medium">
        Total Applications: {jobs.length}
      </div>

      <Table aria-label="Applications table">
        <Table.Content>
          <Table.Header>
            <Table.Column isRowHeader>JOB TITLE</Table.Column>
            <Table.Column>COMPANY</Table.Column>
            <Table.Column>APPLIED</Table.Column>
            <Table.Column>STATUS</Table.Column>
          </Table.Header>

          <Table.Body>
            {jobs.length === 0 ? (
              <Table.Row>
                <Table.Cell>No applications found</Table.Cell>
                <Table.Cell />
                <Table.Cell />
                <Table.Cell />
              </Table.Row>
            ) : (
              jobs.map((job) => (
                <Table.Row key={job._id}>
                  <Table.Cell>{job.jobTitle}</Table.Cell>

                  <Table.Cell>{job.companyName}</Table.Cell>

                  <Table.Cell>
                    {job.createdAt
                      ? new Date(job.createdAt).toLocaleDateString()
                      : "-"}
                  </Table.Cell>

                  <Table.Cell>
                    <Chip color="success" variant="flat" size="sm">
                      {job.status ?? "Applied"}
                    </Chip>
                  </Table.Cell>
                </Table.Row>
              ))
            )}
          </Table.Body>
        </Table.Content>
      </Table>
    </div>
  );
}