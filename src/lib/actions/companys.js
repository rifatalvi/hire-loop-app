'use server';

import { serverMutation } from "../core/server";
import { revalidatePath } from "next/cache"; 

const baseUri = process.env.NEXT_SERVER_BSE_URI
export const createCompany = async (newCompany) =>{
 return serverMutation('/api/company', newCompany)
}


export const updateCompany = async (id, data) => {
    const result = await serverMutation(`/api/company/${id}` , data ,'PATCH');
    console.log(result);
    
    
    revalidatePath('/Dashboard/admin/companies'); 
    
    return result;
}