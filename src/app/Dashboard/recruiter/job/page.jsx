
import { getCompanyLoginUserInfo } from "@/lib/api/companis";
import { getJobsByUserId } from "@/lib/api/jobs";
import { Chip, Table, Button } from "@heroui/react";
// Import your Gravity Icons here, e.g.:
// import { EyeIcon, EditIcon, TrashIcon } from "@gravity-ui/icons"; 

const RecruiterJobs = async () => {
  const company = await getCompanyLoginUserInfo();
  if (!company?._id) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">Recruiter/Company Manage All Jobs</h2>
        <p className="text-zinc-400">No company profile found. Please register your company first.</p>
      </div>
    );
  }
  const jobs = await getJobsByUserId(company._id);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Recruiter/Company Manage All Jobs</h2>
      
      <Table>
        <Table.ResizableContainer>
          <Table.Content aria-label="Job management table" className="min-w-[800px]">
            <Table.Header>
              <Table.Column key="title" isRowHeader defaultWidth="1fr" id="title" minWidth={200}>Job Title</Table.Column>
              <Table.Column key="category" defaultWidth="1fr" id="category" minWidth={150}>Category</Table.Column>
              <Table.Column key="location" defaultWidth="1fr" id="location" minWidth={150}>Location</Table.Column>
              <Table.Column key="status" defaultWidth="1fr" id="status" minWidth={120}>Status</Table.Column>
              <Table.Column key="actions" defaultWidth="1fr" id="actions" minWidth={150}>Actions</Table.Column>
            </Table.Header>
            
            <Table.Body>
              {jobs.map((job, index) => (
                <Table.Row key={job._id?.$oid || job._id || job.id || index}>
                  <Table.Cell>{job.jobTitle}</Table.Cell>
                  <Table.Cell className="capitalize">{job.jobCategory}</Table.Cell>
                  <Table.Cell>{job.location || 'Remote'}</Table.Cell>
                  <Table.Cell>
                    <Chip 
                      color={job.status === 'active' ? "success" : "danger"} 
                      size="sm" 
                      variant="soft"
                    >
                      {job.status}
                    </Chip>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="flex gap-2">
                      <Button isIconOnly size="sm" variant="light" aria-label="View">
                        {/* <EyeIcon /> */} View
                      </Button>
                      <Button isIconOnly size="sm" variant="light" aria-label="Edit">
                        {/* <EditIcon /> */} Edit
                      </Button>
                      <Button isIconOnly size="sm" variant="light" color="danger" aria-label="Delete">
                        {/* <TrashIcon /> */} Delete
                      </Button>
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ResizableContainer>
      </Table>
    </div>
  );
};

export default RecruiterJobs;