// Made by Jiwon Youn

import getCollection, { COMPARISONS_COLLECTION } from "@/db";
import { Comparison } from "@/types";

export default async function getAllComparisons(): Promise<Comparison[]> {
    // get all the comparisons from mongodb
    const comparisonsCollection = await getCollection(COMPARISONS_COLLECTION);
    const data = await comparisonsCollection.find().toArray();

    // convert documents from mongodb to type Comparison
    const comparisons: Comparison[] = data.map((c) =>
        (
            {
                id: c.id,
                optionA: c.optionA,
                optionB: c.optionB,
                question: c.question,
                votedCountA: c.votedCountA,
                votedCountB: c.votedCountB,
            }
        )
    );

    // return the comparisons in reverse order to show the latest posts at the top
    return comparisons.reverse();
}