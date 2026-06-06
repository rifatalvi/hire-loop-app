import { serverQuery } from "../core/server";

export const getJobsByUserId = async (companyId, status = 'active') => {
  try {
    const res = await fetch(
      `${process.env.NEXT_SERVER_BSE_URI}/api/jobs?companyId=${companyId}&status=${status}`,
      { cache: 'no-store' }
    );

    if (!res.ok) {
      console.error(`Jobs API error: ${res.status} ${res.statusText}`);
      return [];
    }

    const text = await res.text();
    if (!text) return [];

    return JSON.parse(text);
  } catch (error) {
    console.error('Failed to fetch jobs:', error);
    return [];
  }
};
export const getJobById = async (jobId) => {
    return serverQuery(`/api/jobs/${jobId}`);
}