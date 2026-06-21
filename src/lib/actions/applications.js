"use server";

import { serverMutation } from "../core/server";
import { getUserSession } from "../core/session";

export const submitApplication = async (submissionData) => {
    const user = await getUserSession();
    if (!user || user.role !== "seeker") {
        throw new Error("Unauthorized");
    }
    return serverMutation('/api/applications', {
        ...submissionData,
        applicantId: user.id,
        applicantName: user.name,
        applicantEmail: user.email,
    });
}