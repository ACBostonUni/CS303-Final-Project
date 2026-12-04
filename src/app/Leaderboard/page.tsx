import getAllComparisons from "@/lib/getAllComparisons";
import LeaderBoardUI from "@/Components/LeaderBoardUI";


export default async function Leaderboard(){

    const fetchedPosts = await getAllComparisons();



    return(
        <LeaderBoardUI postsArray={fetchedPosts}/>

    )

}