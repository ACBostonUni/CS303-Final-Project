"use client"
import {
    OptionsDiv,
    OptionsText,
    QuestionContainer, QuestionDiv,
    QuestionsText,
    StyledCardDiv,
    VoteButton, VoteContainer,
    VoteButtonContainer, VoteCountIndicator, VoteButtonClicked
} from "@/Styles";

{/*The comparison card component housing the 2 elements, the question, and the voting buttons which will call the fuction to update the vote count*/}

import {useState} from "react";
import {Comparison} from "@/types";

    // Need to take in Id, the strings of the question, and the strings of optionA and B Basically just the data type object
    export default function ComparisonCard({
                 id,
            optionA,
            optionB,
            question,
            votedCountA,
            votedCountB
    }: Comparison) {


        const [button1Voted, setVoteA] = useState(false);
        const [button2Voted, setVoteB] = useState(false);


        async function voteForA(){
            if(button1Voted){ // Tapped the vote button again to unvote
                setVoteA(false)
                // Call the update vote to decrement voteA
            } else{
                setVoteA(true);
                // Call the update vote to increment voteA
            }


            if (button2Voted){ // We previously voted for 2, but changed the vote
                // call update vote to decrement voteB
                setVoteB(false);
            }


        }
        async function voteForB(){

            if (button2Voted){ // Tap the vote button again to unvote
                setVoteB(false)
                // Call to decrement voteB
            } else{
                setVoteB(true);
                // Call to increment voteB
            }

            if (button1Voted){ // We previously voted for 1, but changed vote
                // call update vote to decrement voteA
                setVoteA(false);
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
                        {votedCountA}
                    </VoteCountIndicator>

                   <VoteButtonContainer>

                       {button1Voted && <VoteButtonClicked type = "button" onClick = {() => voteForA()}>Voted</VoteButtonClicked>}
                       {!button1Voted && <VoteButton type = "button" onClick = {() => voteForA()}>Vote</VoteButton>}


                       {button2Voted && <VoteButtonClicked type = "button" onClick = {() => voteForB()}>Voted</VoteButtonClicked>}
                       {!button2Voted && <VoteButton type = "button" onClick = {() => voteForB()}>Vote</VoteButton>}

                   </VoteButtonContainer>

                   <VoteCountIndicator>
                       {votedCountB}
                   </VoteCountIndicator>
               </VoteContainer>

            </StyledCardDiv>

        );



    }