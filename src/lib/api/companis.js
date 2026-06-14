import { serverQuery } from "../core/server";
import { getUserSession } from "../core/session";
 
export const getCompanies = async () => {
    return serverQuery("/api/companies");
}

export const getCompany = async (recruiterId) => {
    return serverQuery(`/api/my/companies?recruiterId=${recruiterId}`);
}

export const getCompanyLoginUserInfo = async (recruiterId) => {
    const user = await getUserSession();
    return getCompany(user?.id);

}
