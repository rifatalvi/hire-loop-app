import { serverQuery } from "../core/server";

export const getPlansById = async (planId) => {
    return serverQuery(`/api/plans?plan_id=${planId}`);
}