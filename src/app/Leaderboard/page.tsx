// Made by Austin Camanez


import getAllComparisons from "@/lib/getAllComparisons";
import LeaderBoardUI from "@/Components/LeaderBoardUI";


import { Suspense } from "react";

// async function that awaits the getAllComparisons, so we aren't stuck waiting at render time.
async function LeaderboardContent() {
    "use cache"
    const fetchedPosts = await getAllComparisons();
    return <LeaderBoardUI postsArray={fetchedPosts} />;
}

export default function Leaderboard() {

                        // Suspense to alert the user
    return (
        <Suspense fallback={<p>Loading Cards...</p>}>
            <LeaderboardContent />
        </Suspense>
    );
}
