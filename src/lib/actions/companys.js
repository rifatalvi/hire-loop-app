'use server';

import { serverMutation } from "../core/server";

const baseUri = process.env.NEXT_SERVER_BSE_URI
export const createCompany = async (newCompany) =>{
 return serverMutation('/api/company', newCompany)
}