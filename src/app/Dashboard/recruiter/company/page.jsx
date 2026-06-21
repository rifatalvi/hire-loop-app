import { getUserSession } from "@/lib/core/session";
import CompanyProfile from "./CompanyProfile";
import { getCompany } from "@/lib/api/companis";
    
const companyDashboardPage = async () => {
    const sessionUser = await getUserSession();
    const companyData = await getCompany(sessionUser?.id); 

    return (
        <div>
            <CompanyProfile sessionUser={sessionUser} recruiterCompany={companyData}></CompanyProfile>
        </div>
    );
};

export default companyDashboardPage;
