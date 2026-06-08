"use client";

import { Table, Chip, Button } from "@heroui/react";
import { Eye, Pencil, Trash2 } from "lucide-react";

export default function JobsTable({ jobs = [] }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-[#121214] p-2">
      <Table>
     
          <Table.Content
            aria-label="Company jobs table"
            className="min-w-200"
          >
            <Table.Header>
              <Table.Column isRowHeader>JOB</Table.Column>
              <Table.Column>CATEGORY</Table.Column>
              <Table.Column>TYPE</Table.Column>
              <Table.Column>LOCATION</Table.Column>
              <Table.Column>STATUS</Table.Column>
              <Table.Column>ACTIONS</Table.Column>
            </Table.Header>

            <Table.Body>
              {jobs.map((job) => (
                <Table.Row key={job._id}>
                  <Table.Cell>
                    <div className="flex flex-col">
                      <span className="font-medium">
                        {job.jobTitle}
                      </span>
                      <span className="text-xs text-zinc-500">
                        {job._id}
                      </span>
                    </div>
                  </Table.Cell>

                  <Table.Cell className="capitalize">
                    {job.jobCategory}
                  </Table.Cell>

                  <Table.Cell className="capitalize">
                    {job.jobType}
                  </Table.Cell>

                  <Table.Cell>
                    {job.isRemote ? "Remote" : job.location}
                  </Table.Cell>

                  <Table.Cell>
                    <Chip
                      size="sm"
                      color={
                        job.status === "active"
                          ? "success"
                          : "danger"
                      }
                      variant="soft"
                    >
                      {job.status}
                    </Chip>
                  </Table.Cell>

                  <Table.Cell>
                    <div className="flex items-center gap-2">
                      <Button
                        isIconOnly
                        size="sm"
                        variant="light"
                      >
                        <Eye size={16} />
                      </Button>

                      <Button
                        isIconOnly
                        size="sm"
                        variant="light"
                      >
                        <Pencil size={16} />
                      </Button>

                      <Button
                        isIconOnly
                        size="sm"
                        variant="danger-soft"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
       
      </Table>
    </div>
  );
}