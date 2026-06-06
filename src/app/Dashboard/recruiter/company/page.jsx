import { auth } from "@/lib/auth";
import CompanyProfile from "./CompanyProfile";
import { headers } from "next/headers";
import { getCompany } from "@/lib/api/companis";
    
const companyDashboardPage = async () => {

const getSessionUser = await auth.api.getSession({
    headers: await headers() // you need to pass the headers object.
})
const sessionUser = getSessionUser?.user;
           
            const companyData = await getCompany(sessionUser?.id); 

    return (
        <div>
            <CompanyProfile sessionUser={sessionUser} recruiterCompany={companyData}></CompanyProfile>
        </div>
    );
};

export default companyDashboardPage;
