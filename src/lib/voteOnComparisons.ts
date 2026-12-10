// Made by Jiwon Youn

"use server";
import getCollection, { COMPARISONS_COLLECTION } from "@/db";
import { revalidatePath } from "next/cache"; // Added so that everytime a change is made, we rerender the leaderboard, otherwise it is cached to avoid the build time errors with new Date - Austin C
export default async function voteOnComparison(
    // id of the comparison which is being voted on
    postId: number,

    // A or B depending on which option the client chose
    option: "A" | "B",

    // vote: 1 to increment a vote by 1, -1 to decrement a vote by -1
    vote: 1 | -1,
) {
    const comparisonsCollection = await getCollection(COMPARISONS_COLLECTION);

    // choose which field in mongodb to update
    const field = option === "A" ? "votedCountA" : "votedCountB";

    // find the post by id, then use $inc to increment or decrement
    const res = await comparisonsCollection.updateOne(
        {id: postId},
        {$inc: {[field]: vote}},
    );

    // Revalidate the Leaderboard so that we get fresh data shown. It is cached so without doing this it would show stale data even on refresh.
    revalidatePath("/Leaderboard");

    // inspect if db saved the update, if not, throw an error message
    if (!res.acknowledged) {
        throw new Error("Update failed");
    }
}