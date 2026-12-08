//MADE BY JORGE PEREIRAS

"use server"

import getCollection, {COMPARISONS_COLLECTION} from "@/db";
import { revalidatePath } from "next/cache"; // Added so that everytime a change is made, we rerender the leaderboard, otherwise it is cached to avoid the build time errors with new Date - Austin C
//server action, validates the input and saves a new comparison to the database
export default async function createNewPost(
    optionA: string,
    optionB: string,
    question: string,
): Promise<{ok: boolean; error?: string}>{

    //remove leading/trailing whitespace so "  " counts as empty
    const a = optionA.trim();
    const b = optionB.trim();
    const q = question.trim();

    //reject empty fields
    if(!a){
        return{ok: false, error: "Missing input parameter for Option A"};
    }
    else if(!b){
        return{ok: false, error: "Missing input parameter for Option B"};
    }
    else if(!q){
        return{ok: false, error: "Missing input parameter for Question"};
    }

    //enforce max lengths: 50 chars for options, 150 for the question
    if(a.length > 50){
        return{ok: false, error: "Input for parameter Option A is too long. Max length is 50 characters"};
    }
    else if(b.length > 50){
        return{ok: false, error: "Input for parameter Option B is too long. Max length is 50 characters"};
    }
    else if(q.length > 150){
        return{ok: false, error: "Input for parameter Question is too long. Max length is 150 characters"};
    }

    //get the comparisons collection (connects to MongoDB on first use)
    const collection = await getCollection(COMPARISONS_COLLECTION);

    //insert the new comparison with both vote counters starting at zero
    await collection.insertOne({
        id: Date.now(),
        optionA: a,
        optionB: b,
        question: q,
        votedCountA: 0,
        votedCountB: 0,
    });
    revalidatePath("/Leaderboard"); // Revalidate the Leaderboard so that we get fresh data shown. It is cached so without doing this it would show stale data even on refresh.
    //signal success to the caller
    return{ok: true};
}