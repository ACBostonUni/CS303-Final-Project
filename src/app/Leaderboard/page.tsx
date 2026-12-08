// Made by Austin Camanez

import getAllComparisons from "@/lib/getAllComparisons";
import LeaderBoardUI from "@/Components/LeaderBoardUI";



import type { Metadata } from 'next';

// Page title
export const metadata: Metadata = {
    title: 'Leaderboard',
};

async function LeaderboardContent() {
    "use cache"; //Caches the leaderboard query to prevent build-time MongoDB date errors (cleared automatically via revalidatePath whenever votes or posts update).
                // When Mongo opens a connection pool, it internally creates timestamps using the system clock,
                // NextJs tries to prerender routes, however, it detects this code reading the system clock, which introduces non-determinism (ambiguity)

    const fetchedPosts = await getAllComparisons(); // grab the Array of all ComparisonPosts from Db
    return <LeaderBoardUI postsArray={fetchedPosts} />;
}

export default function Leaderboard() {
    return <LeaderboardContent/>;
}