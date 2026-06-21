import { serverQuery } from "../core/server";
import { getUserSession } from "../core/session";
 
export const getCompanies = async () => {
    return serverQuery("/api/companies");
}

export const getCompany = async (recruiterId) => {
    return serverQuery(`/api/my/companies?recruiterId=${recruiterId}`);
}

export const getCompanyLoginUserInfo = async () => {
    const user = await getUserSession();
    if (!user) {
        throw new Error("User session not found. Please sign in.");
    }
    return getCompany(user.id);
}
