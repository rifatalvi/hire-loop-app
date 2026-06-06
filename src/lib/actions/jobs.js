'use server';

import { serverQuery } from "../core/server";

const baseUri = process.env.NEXT_SERVER_BSE_URI
export const createJobs = async (newJobsData) => {
    try {
  
        const res = await fetch(`${baseUri}/api/jobs`, {
             method: 'POST',
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(newJobsData)
        });

        if (!res.ok) {
            throw new Error(`Failed to post job. Server responded with status: ${res.status}`);
        }

        const data = await res.json();
        return data; 

    } catch (error) {
        console.error("Error inside createJobs fetch:", error);
        return null; 
    }
}
export const getJobs= async () => {
    return serverQuery('/api/jobs');
}
