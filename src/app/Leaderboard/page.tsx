// Made by Austin Camanez

import getAllComparisons from "@/lib/getAllComparisons";
import LeaderBoardUI from "@/Components/LeaderBoardUI";


async function LeaderboardContent() {
    "use cache";
    const fetchedPosts = await getAllComparisons();
    return <LeaderBoardUI postsArray={fetchedPosts} />;
}

export default function Leaderboard() {
    return <LeaderboardContent />;
}