'use server';

import { serverMutation } from "../core/server";
import { revalidatePath } from "next/cache"; 
import { getUserSession } from "../core/session";

export const createCompany = async (newCompany) =>{
    const user = await getUserSession();
    if (!user || user.role !== "recruiter") {
        throw new Error("Unauthorized");
    }
    return serverMutation('/api/company', newCompany)
}


export const updateCompany = async (id, data) => {
    const user = await getUserSession();
    if (!user || user.role !== "admin") {
        throw new Error("Unauthorized");
    }

    const result = await serverMutation(`/api/company/${id}` , data ,'PATCH');
    
    revalidatePath('/Dashboard/admin/companies'); 
    
    return result;
}