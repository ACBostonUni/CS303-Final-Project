"use client"
import {
    OptionsDiv,
    OptionsText,
    QuestionContainer, QuestionDiv,
    QuestionsText,
    StyledCardDiv,
    VoteButton, VoteContainer,
    VoteButtonContainer, VoteCountIndicator, VoteButtonClicked
} from "@/ComparisonCardStyles";

import voteOnComparison from "@/lib/voteOnComparisons";



import {useEffect, useState} from "react";
import {Comparison} from "@/types";




    // Need to take in id, the strings of the question, and the strings of optionA and B Basically just the data type object
    //The comparison card component housing the 2 elements, the question, and the voting buttons which will call the function to update the vote count
    export default function ComparisonCard({
                 id,
            optionA,
            optionB,
            question,
            votedCountA,
            votedCountB,

    }: Comparison) {


        const [button1Voted, setVoteA] = useState(false);
        const [button2Voted, setVoteB] = useState(false);

        const [voteCountA, setVoteCountA ] = useState(votedCountA); // local UseState for vote count of optionA
        const [voteCountB, setVoteCountB] = useState(votedCountB); // local UseState for vote count of optionB

        useEffect(() => {


            queueMicrotask(() => { // Here to stop the ESLint Error. runs async right after the mount pass finishes
                                        // Direct State updates inside the useEffect force the comp to render twice on load

                const voted = localStorage.getItem(`card_${id}`)
                if(voted === "A"){
                    setVoteA(true);
                } else if (voted === "B"){
                    setVoteB(true);
                }

            });



        }, [id]); // passing in id Stops the storage check from re-running unnecessarily

        async function voteForA(){
            if(button1Voted){ // Tapped the vote button again to unvote
                setVoteA(false)
                // Call the update vote to decrement voteA (We unassigned our vote)
                setVoteCountA(voteCountA - 1);
                localStorage.removeItem(`card_${id}`);
                await voteOnComparison(id, "A", -1);

            } else{
                setVoteA(true);
                setVoteCountA(voteCountA + 1);
                localStorage.setItem(`card_${id}`, "A");

                if (button2Voted){ // We previously voted for 2, but changed the vote
                    // call update vote to decrement voteB
                    setVoteB(false);
                    setVoteCountB(voteCountB - 1);
                    await voteOnComparison(id, "B", -1); // decrement in Database


                }
                await voteOnComparison(id, "A", 1); // Increment in Database
            }



        }
        async function voteForB(){

            if (button2Voted){ // Tap the vote button again to unvote
                setVoteB(false)
                // Call to decrement voteB
                setVoteCountB(voteCountB - 1);
                localStorage.removeItem(`card_${id}`);
                await voteOnComparison(id, "B", -1);
            } else{
                setVoteB(true);
                // Call to increment voteB
                setVoteCountB(voteCountB + 1);
                localStorage.setItem(`card_${id}`, "B");
                if (button1Voted){ // We previously voted for A, but changed vote
                    // call update vote to decrement voteA
                    setVoteA(false);
                    setVoteCountA(voteCountA - 1);
                    await voteOnComparison(id, "A", -1);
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
                    <VoteCountIndicator>
                        {voteCountA}
                    </VoteCountIndicator>

                   <VoteButtonContainer>

                       {button1Voted && <VoteButtonClicked type = "button" onClick = {() => voteForA()}>Voted</VoteButtonClicked>}
                       {!button1Voted && <VoteButton type = "button" onClick = {() => voteForA()}>Vote</VoteButton>}


                       {button2Voted && <VoteButtonClicked type = "button" onClick = {() => voteForB()}>Voted</VoteButtonClicked>}
                       {!button2Voted && <VoteButton type = "button" onClick = {() => voteForB()}>Vote</VoteButton>}

                   </VoteButtonContainer>

                   <VoteCountIndicator>
                       {voteCountB}
                   </VoteCountIndicator>
               </VoteContainer>

            </StyledCardDiv>

        );



    }