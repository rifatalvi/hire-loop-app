"use client";

import React from 'react';
import { Table, Chip, Button } from '@heroui/react';
import { 
  Code, 
  LayoutCells, 
  Database, 
  Cloud, 
  Cpu, 
  Gear 
} from '@gravity-ui/icons';

// Utility helper to format the "Applied" relative time string
const formatRelativeTime = (dateString) => {
  const now = new Date();
  const appliedDate = new Date(dateString);
  const diffInMs = now - appliedDate;
  
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  if (diffInHours < 24) {
    return diffInHours <= 1 ? "1 hour ago" : `${diffInHours} hours ago`;
  }
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return diffInDays === 1 ? "1 day ago" : `${diffInDays} days ago`;
  }
  
  const diffInWeeks = Math.floor(diffInDays / 7);
  return diffInWeeks === 1 ? "1 week ago" : `${diffInWeeks} weeks ago`;
};

// Helper mapping to choose icons and background colors based on the job title
// Adjusted to match the dark circular/square icon wrappers in the screenshot
const getJobStyle = (title) => {
  return { icon: <Gear width="16" height="16" className="text-white" />, bg: 'bg-[#242526]' };
};

// Helper mapping for the status badges matching your screenshot colors (Light Gray Pill)
const getStatusChip = (status = "Applied") => {
  return (
    <Chip 
      variant="flat" 
      className="bg-[#e4e6eb] text-[#1c1e21] text-xs font-normal px-4 py-1.5 rounded-full border-none"
    >
      Applied
    </Chip>
  );
};

const ApplicationsTable = ({ applications }) => {
  return (
    <div className="w-full bg-[#0a0a0a] p-6 rounded-xl min-h-screen text-white">
      {/* Applications Title */}
      <h2 className="text-xl font-semibold mb-6 text-white px-2">
        Applications ({applications.length})
      </h2>

      {/* Main Table Wrapper matching the exact white layout in screenshot */}
      <div className="bg-white rounded-2xl overflow-hidden p-4 shadow-sm">
        <Table 
          className="w-full"
          classNames={{
            base: "bg-transparent",
            table: "border-collapse",
            thead: "[&>tr]:border-b [&>tr]:border-gray-100",
            th: "bg-transparent text-gray-400 font-normal text-xs py-4 border-b border-gray-100 first:pl-4 last:pr-4 uppercase tracking-wider",
            tr: "border-b border-gray-100/80 hover:bg-gray-50/50 transition-colors last:border-none",
            td: "py-5 align-middle first:pl-4 last:pr-4 text-gray-800 text-sm"
          }}
        >
          <Table.ScrollContainer>
            <Table.Content aria-label="Job applications tracking table">
              <Table.Header>
                <Table.Column className="w-[40%] text-left">Job Title</Table.Column>
                <Table.Column className="w-[20%] text-left">Company</Table.Column>
                <Table.Column className="w-[15%] text-left">Applied</Table.Column>
                <Table.Column className="w-[15%] text-left">Status</Table.Column>
                <Table.Column className="w-[10%] text-right">Action</Table.Column>
              </Table.Header>
              
              <Table.Body emptyContent={"No applications found."}>
                {applications.map((job) => {
                  const style = getJobStyle(job.jobTitle);
                  
                  const workType = job.workType || "Full-time";
                  const locationType = job.locationType || "Remote";
                  const status = job.status || "Applied"; 

                  return (
                    <Table.Row key={job._id?.$oid || job.jobId}>
                      {/* JOB TITLE COLUMN */}
                      <Table.Cell>
                        <div className="flex items-center gap-4">
                          <div className={`p-2.5 rounded-xl flex items-center justify-center shadow-sm ${style.bg}`}>
                            {style.icon}
                          </div>
                          <div className="flex flex-col gap-0.5">
                            <span className="font-semibold text-gray-200/40 text-[15px] filter brightness-50">
                              {job.jobTitle}
                            </span>
                            <span className="text-xs text-gray-400 font-normal">
                              {workType} • {locationType}
                            </span>
                          </div>
                        </div>
                      </Table.Cell>

                      {/* COMPANY COLUMN */}
                      <Table.Cell>
                        <span className="text-gray-400 text-[14px]">
                          {job.companyName}
                        </span>
                      </Table.Cell>

                      {/* APPLIED COLUMN */}
                      <Table.Cell>
                        <span className="text-gray-600 text-[14px]">
                          {formatRelativeTime(job.createdAt?.$date || job.createdAt)}
                        </span>
                      </Table.Cell>

                      {/* STATUS COLUMN */}
                      <Table.Cell>
                        {getStatusChip(status)}
                      </Table.Cell>

                      {/* ACTION COLUMN */}
                      <Table.Cell className="text-right">
                        <Button 
                          size="sm" 
                          variant="light" 
                          className="text-gray-400 hover:text-gray-800 font-normal text-sm bg-transparent"
                          onClick={() => console.log('Details for:', job.jobId)}
                        >
                          Details
                        </Button>
                      </Table.Cell>
                    </Table.Row>
                  );
                })}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </div>
    </div>
  );
};

export default ApplicationsTable;