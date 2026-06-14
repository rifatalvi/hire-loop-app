import { serverQuery } from "../core/server";

export const getApplicationsByJobId = async (applicationId) => {
    return serverQuery(`/api/applications?application=${applicationId}`);
}