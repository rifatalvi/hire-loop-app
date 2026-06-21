'use server';

import { serverMutation, serverQuery } from "../core/server";

export const createJobs = async (newJobsData) => {
    return serverMutation('/api/jobs', newJobsData);
}

export const getJobs = async () => {
    return serverQuery('/api/jobs');
}
