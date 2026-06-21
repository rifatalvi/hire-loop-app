import { serverQuery } from "../core/server";

export const getJobsByUserId = async (companyId, status = 'active') => {
    return serverQuery(`/api/jobs?companyId=${companyId}&status=${status}`);
};

export const getJobById = async (jobId) => {
    return serverQuery(`/api/jobs/${jobId}`);
}