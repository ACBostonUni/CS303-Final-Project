//MADE BY JORGE PEREIRAS

//used the same structure learned during discussion 9 (Nextjs 3)
import {MongoClient, Db, Collection} from "mongodb";
import {Comparison} from "./types";

//connection string is read from environment variables
const MONGO_URI = process.env.MONGO_URI as string;

//fail fast at startup if it is missing, instead of crashing later on the first query
if(!MONGO_URI) {
    throw new Error("MONGO_URI environment variable is undefined");
}

//name of the database inside the MongoDB cluster
const DB_NAME = "CompareIt_Database";

//exported so other files can reference the collection name without hardcoding it
export const COMPARISONS_COLLECTION = "comparison-collection";

//module level cache so the connection is created once and reused across requests
let client: MongoClient | null = null;
let db: Db | null = null;

//creates the MongoDB client (only if one does not exist yet) and returns the database
async function connect(): Promise<Db>{
    if(!client){
        client = new MongoClient(MONGO_URI);
        await client.connect();
    }
    return client.db(DB_NAME);
}

//returns a typed collection, connecting to the database on first use
export default async function getCollection(
    collectionName: string,
): Promise<Collection<Comparison>>{

    //reuse the cached database if we already have it
    if(!db){
        db = await connect();
    }

    //typed with Comparison so queries and inserts are type checked
    return db.collection<Comparison>(collectionName);
}