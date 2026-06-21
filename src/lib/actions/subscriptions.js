"use server";

import { serverMutation } from "../core/server";
import { getUserSession } from "../core/session";

export const createdSubscription = async (subInfo) => {
    const user = await getUserSession();
    if (!user) {
        throw new Error("Unauthorized");
    }
    return serverMutation('/api/subscriptions', subInfo);
}