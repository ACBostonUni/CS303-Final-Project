import getCollection, { COMPARISONS_COLLECTION } from "@/db";
import { Comparison } from "@/types";

export default async function getAllComparisons(): Promise<Comparison[]> {
    // get all the comparisons from mongodb
    const comparisonsCollection = await getCollection(COMPARISONS_COLLECTION);
    const data = await comparisonsCollection.find().toArray();



}