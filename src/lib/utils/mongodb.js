/**
 * Extract a usable string ID from a MongoDB document, handling both
 * extended-JSON ({$oid: "..."}) and plain string formats.
 */
export const getDocumentId = (doc) => {
    if (!doc) return undefined;
    return doc._id?.$oid || doc._id;
};
