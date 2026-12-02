"use server"

import getCollection, {COMPARISONS_COLLECTION} from "@/db";

export default async function createNewPost(
    optionA: string,
    optionB: string,
    question: string,
): Promise<{ok: boolean; error?: string}>{
    const a = optionA.trim();
    const b = optionB.trim();
    const q = question.trim();

    if(!a){
        return{ok: false, error: "Missing input parameter for Option A"};
    }
    else if(!b){
        return{ok: false, error: "Missing input parameter for Option B"};
    }
    else if(!q){
        return{ok: false, error: "Missing input parameter for Question"};
    }

    if(a.length > 50){
        return{ok: false, error: "Input for parameter Option A is too long. Max length is 50 characters"};
    }
    else if(b.length > 50){
        return{ok: false, error: "Input for parameter Option B is too long. Max length is 50 characters"};
    }
    else if(q.length > 150){
        return{ok: false, error: "Input for parameter Question is too long. Max length is 150 characters"};
    }

    const collection = await getCollection(COMPARISONS_COLLECTION);
    await collection.insertOne({
        id: Date.now(),
        optionA: a,
        optionB: b,
        question: q,
        votedCountA: 0,
        votedCountB: 0,
    });

    return{ok: true};
}