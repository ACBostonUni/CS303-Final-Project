"use client"
import {
    OptionsDiv,
    OptionsText,
    QuestionContainer, QuestionDiv,
    QuestionsText,
    StyledCardDiv,
    VoteButton, VoteContainer,
    VoteButtonContainer, VoteCountIndicatorRed, VoteCountIndicatorBlue, VoteButtonClicked
} from "@/Styles";

import voteOnComparison from "@/lib/voteOnComparisons";



import {useEffect, useState} from "react";
import {Comparison} from "@/types";




    // Need to take in id, the strings of the question, and the strings of optionA and B Basically just the data type object
    //The comparison card component housing the 2 elements, the question, and the voting buttons which will call the function to update the vote count

    // local storage is used to make sure that a singular client only votes once.
    export default function ComparisonCard({
                 id,
            optionA,
            optionB,
            question,
            votedCountA,
            votedCountB

    }: Comparison) {


        const [button1Voted, setVoteA] = useState(false); // Track if optionA voted
        const [button2Voted, setVoteB] = useState(false); // Track if optionB voted

        const [voteCountA, setVoteCountA ] = useState(votedCountA); // local UseState for vote count of optionA
        const [voteCountB, setVoteCountB] = useState(votedCountB); // local UseState for vote count of optionB

        useEffect(() => { // useEffect to track if a user previously voted. so vote state saved even on refresh


            queueMicrotask(() => { // Here to stop the ESLint Error. runs async right after the mount pass finishes
                                        // while running fast enough (before the browser paints the screen) that the user never sees a visual flicker.

                const voted = localStorage.getItem(`card_${id}`)
                if(voted === "A"){
                    setVoteA(true);
                } else if (voted === "B"){
                    setVoteB(true);
                }

            });



        }, [id]); // passing in id because having a dependency array at all is what stops it from running after every single render.
            // ensures the storage check re-runs whenever that component represents a different comparison.

        async function voteForA(){
            if(button1Voted){ // Tapped the vote button again to unvote
                setVoteA(false)
                // Call the update vote to decrement voteA (We unassigned our vote)
                setVoteCountA(voteCountA - 1);
                localStorage.removeItem(`card_${id}`); // Log in local storage that we unvoted for A on this comparison
                await voteOnComparison(id, "A", -1); // Update DB

            } else{ // Update a +1 vote because we haven't voted for A yet.
                setVoteA(true);
                setVoteCountA(voteCountA + 1); // increment locally so the user sees it instantly
                localStorage.setItem(`card_${id}`, "A"); // Log in local storage that we voted for A on this comparison

                if (button2Voted){ // We previously voted for 2, but changed the vote
                    // call update vote to decrement voteB
                    setVoteB(false); // now not voting for B, because we switched to A
                    setVoteCountB(voteCountB - 1); // local count
                    await voteOnComparison(id, "B", -1); // decrement in DB option B because we voted for A
                }
                await voteOnComparison(id, "A", 1); // Increment in Database
            }



        }
        async function voteForB(){

            if (button2Voted){ // Tap the vote button again to unvote
                setVoteB(false)
                // Call to decrement voteB
                setVoteCountB(voteCountB - 1);
                localStorage.removeItem(`card_${id}`); // Log in local storage that we unvoted for B on this comparison
                await voteOnComparison(id, "B", -1);
            } else{
                setVoteB(true);
                // Call to increment voteB
                setVoteCountB(voteCountB + 1); // increment locally so the user sees it instantly
                localStorage.setItem(`card_${id}`, "B"); // Log in local storage that we voted for B on this comparison
                if (button1Voted){ // We previously voted for A, but changed vote
                    // call update vote to decrement voteA
                    setVoteA(false);
                    setVoteCountA(voteCountA - 1); // decrement locally so the user sees it instantly
                    await voteOnComparison(id, "A", -1); // decrement A count in DB because we switched our vote to B
                }

                await voteOnComparison(id, "B", 1);
            }
        }

        return(

            <StyledCardDiv>

                <QuestionContainer>

                    <OptionsDiv>

                        <OptionsText>
                            {optionA}
                        </OptionsText>

                    </OptionsDiv>


                    <QuestionDiv>

                        <QuestionsText>
                            {question}
                        </QuestionsText>

                    </QuestionDiv>



                    <OptionsDiv>

                        <OptionsText>
                            {optionB}
                        </OptionsText>

                    </OptionsDiv>

                </QuestionContainer>



               <VoteContainer>
                    <VoteCountIndicatorRed>
                        {voteCountA}
                    </VoteCountIndicatorRed>

                   <VoteButtonContainer>

                       {button1Voted && <VoteButtonClicked type = "button" onClick = {() => voteForA()}>Voted</VoteButtonClicked>}
                       {!button1Voted && <VoteButton type = "button" onClick = {() => voteForA()}>Vote</VoteButton>}


                       {button2Voted && <VoteButtonClicked type = "button" onClick = {() => voteForB()}>Voted</VoteButtonClicked>}
                       {!button2Voted && <VoteButton type = "button" onClick = {() => voteForB()}>Vote</VoteButton>}

                   </VoteButtonContainer>

                   <VoteCountIndicatorBlue>
                       {voteCountB}
                   </VoteCountIndicatorBlue>
               </VoteContainer>

            </StyledCardDiv>

        );



    }