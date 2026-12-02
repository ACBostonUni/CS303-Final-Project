//used the same structure learned during discussion 9 (Nextjs 3)
import {MongoClient, Db, Collection} from "mongodb";
import {Comparison} from "./types";

const MONGO_URI = process.env.MONGO_URI;
if(!MONGO_URI) {
    throw new Error("MONGO_URI environment variable is undefined");
}

const DB_NAME = "comparison-app";
export const COMPARISONS_COLLECTION = "comparison-collection";

let client: MongoClient | null = null;
let db: Db | null = null;

async function connect(): Promise<Db>{
    if(!client){
        client = new MongoClient(MONGO_URI);
        await client.connect();
    }
    return client.db(DB_NAME);
}

export default async function getCollection(
    collectionName: string,
): Promise<Collection<Comparison>>{
    if(!db){
        db = await connect();
    }
    return db.collection<Comparison>(collectionName);
}