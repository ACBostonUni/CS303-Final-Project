//MADE BY JORGE PEREIRAS
"use client"

import styled from "styled-components";

const PageWrapper = styled.div`
    background-color: #FAFAFA;
    /*90% width*/
    width: 100%;
    /*vertical margin of (0) and horizontal margin in (auto)*/
    margin: 0 auto;
    /*font in form of [font-style] [font-variant] [font-weight] [font-size] [font-family]*/
    font: normal small-caps bold calc(2px + 2vw) Arial, "Helvetica Neue", Helvetica, sans-serif;
    /*No white spaces at the bottom*/
    min-height: 100vh;
    padding: 3% 0;
    @media screen and (max-width: 800px){
        font-size: calc(2px + 4vw)
    }
`;

const StyledSubtitle = styled.p`
    display: flex;
    align-items: center;
    justify-content: center;
    color: #262626;
    margin-bottom: 3%;
    font-variant: normal;
    font-weight: 700;
    font-size: calc(2px + 2vw);
    @media screen and (max-width: 800px){
        font-size: calc(2px + 4vw)
    }
`;

const PageContainer = styled.div`
    background-color: #FFFFFF;
    margin: 0 auto;
    width: 95%;
    border-radius: 20px;
    padding: 2% 0;
    box-sizing: border-box;
    height: 85%;
`;

const OptionsContainerTop = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 5% 1% 5%;
    font-variant: normal;
    font-weight: 600;
    font-size: calc(2px + 1.5vw);
    @media screen and (max-width: 800px){
        display: none;
    }
`;

const StyledOptionATop = styled.p`
    display: inline-block;
    background-color: #EF4444;
    color: #FFFFFF;
    padding: 2%;
    border-radius: 20px;
`;

const StyledOptionBTop = styled.p`
    display: inline-block;
    background-color: #3B82F6;
    color: #FFFFFF;
    padding: 2%;
    border-radius: 20px;
`;

const OptionsContainerMain = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 5% 1% 5%;
    @media screen and (max-width: 800px){
        flex-direction: column;
        justify-content: center;
    }
`;

const StyledOptionAMain = styled.div`
    background-color: #EF4444;
    align-items: center;
    justify-content: center;
    padding: 1%;
    border-radius: 20px;
    width: 49%;
    @media screen and (max-width: 800px){
        width: 100%;
        margin-bottom: 2%;
    }
`;

const StyledRED = styled.p`
    display: flex;
    align-items: center;
    justify-content: center;
    color: #F3F4F6;
    margin: 3%;
    font-variant: normal;
    font-weight: 600;
    font-size: calc(2px + 2vw);
    @media screen and (max-width: 800px){
        font-size: calc(2px + 4vw)
    }
`;

const StyledInputOptionA = styled.input`
    width: 100%;
    border-radius: 20px;
    background-color: #FFFFFF;
    color: #262626;
    border: none;
    height: 10vh;
    font-variant: normal;
    font-weight: 400;
    font-size: calc(2px + 1vw);
    padding: 3%;
    margin-bottom: 1%;
    @media screen and (max-width: 800px){
        font-size: calc(2px + 2vw)
    }
`;

const StyledOptionBMain = styled.div`
    background-color: #3B82F6;
    align-items: center;
    justify-content: center;
    padding: 1%;
    border-radius: 20px;
    width: 49%;
    @media screen and (max-width: 800px){
        width: 100%;
    }
`;

const StyledBLUE = styled.p`
    display: flex;
    align-items: center;
    justify-content: center;
    color: #F3F4F6;
    margin: 3%;
    font-variant: normal;
    font-weight: 600;
    font-size: calc(2px + 2vw);
    @media screen and (max-width: 800px){
        font-size: calc(2px + 4vw)
    }
`;

const StyledInputOptionB = styled.input`
    width: 100%;
    border-radius: 20px;
    background-color: #FFFFFF;
    color: #262626;
    border: none;
    height: 10vh;
    font-variant: normal;
    font-weight: 400;
    font-size: calc(2px + 1vw);
    padding: 3%;
    margin-bottom: 1%;
    @media screen and (max-width: 800px){
        font-size: calc(2px + 2vw)
    }
`;

const StyledQuestionMain = styled.div`
    align-items: center;
    justify-content: center;
`;

const StyledYOURQUESTION = styled.p`
    display: flex;
    align-items: center;
    color: #262626;
    margin: 2% 5% 1% 5%;
    font-variant: normal;
    font-weight: 600;
    font-size: calc(2px + 1.5vw);
    @media screen and (max-width: 800px){
        font-size: calc(2px + 3vw)
    }
`;

const StyledInputQuestion = styled.input`
    width: 90%;
    display: block;
    margin: auto;
    border-radius: 20px;
    background-color: #FAFAFA;
    border: 2px solid #D4D4D4;
    color: #262626;
    height: 10vh;
    font-variant: normal;
    font-weight: 400;
    font-size: calc(2px + 1vw);
    padding: 1.5%;
    @media screen and (max-width: 800px){
        font-size: calc(2px + 2vw)
    }
`;

const StyledPostButton = styled.button`
    width: 90%;
    display: block;
    margin: 1% auto 0 auto;
    border-radius: 20px;
    background-color: #3B82F6;
    color: #F3F4F6;
    border: none;
    height: 6vh;
    font-variant: normal;
    font-weight: 400;
    font-size: calc(2px + 1.5vw);
    cursor: pointer;
    @media screen and (max-width: 800px){
        font-size: calc(2px + 3vw)
    }
`;

const StyledClearButton = styled.button`
    width: 90%;
    display: block;
    margin: 1% auto 0 auto;
    border-radius: 20px;
    background-color: #737373;
    color: #F3F4F6;
    border: none;
    height: 6vh;
    font-variant: normal;
    font-weight: 400;
    font-size: calc(2px + 1.5vw);
    cursor: pointer;
    @media screen and (max-width: 800px){
        font-size: calc(2px + 3vw)
    }
`;

const StyledLastMessage = styled.p<{$success: boolean}>`
    display: flex;
    align-items: center;
    justify-content: center;
    /* Green for success, red for error, based on the $success prop */
    color: ${(props) => (props.$success ? "#008000" : "#FF0000")};
    margin: 2% auto 0 auto;
    min-height: calc(2px + 1vw);
    font-variant: normal;
    font-weight: 700;
    font-size: calc(2px + 1.5vw);
    @media screen and (max-width: 800px){
        font-size: calc(2px + 3vw)
    }
`;

import {useState} from "react";
import createNewPost from "@/lib/createNewPost";


export default function PostForm() {
    //form field values (controlled inputs)
    const [optionA, setOptionA] = useState("");
    const [optionB, setOptionB] = useState("");
    const [question, setQuestion] = useState("");

    //feedback shown to the user after posting (Comparison posted OR Something went wrong)
    const [message, setMessage] = useState("");

    //controls message color, true = green, false = red
    const [success, setSuccess] = useState(false);

    //sends the comparison to the backend
    async function handlePost() {
        try{
            //calls the API helper with the three form values
            const result = await createNewPost(optionA, optionB, question);

            if (result.ok) {
                //reset the form only on success so users do not lose input on failure
                setOptionA("");
                setOptionB("");
                setQuestion("");
                setSuccess(true);
                setMessage("Comparison posted");
            } else {
                //server responded, but with an error status
                setSuccess(false);
                setMessage("Something went wrong");
            }
        } catch {
            //request failed
            setSuccess(false);
            setMessage("Something went wrong");
        }
    }

    //clear all button
    //resets all inputs and hides any status message
    function handleClear(){
        setOptionA("");
        setOptionB("");
        setQuestion("");
        setMessage("");
    }

    return (
        <PageWrapper>
            <StyledSubtitle>Create Your Own Comparison!</StyledSubtitle>
            <PageContainer>

                {/* Labels above the two option boxes */}
                <OptionsContainerTop>
                    <StyledOptionATop>Option A</StyledOptionATop>
                    <StyledOptionBTop>Option B</StyledOptionBTop>
                </OptionsContainerTop>

                <OptionsContainerMain>
                    {/* Option A (red) input */}
                    <StyledOptionAMain>
                        <StyledRED>RED</StyledRED>
                        <StyledInputOptionA
                            placeholder='Enter option A... (e.g., "House")'
                            value={optionA}
                            onChange={(e) => setOptionA(e.target.value)}
                        />
                    </StyledOptionAMain>

                    <StyledOptionBMain>
                        {/* Option B (blue) input */}
                        <StyledBLUE>BLUE</StyledBLUE>
                        <StyledInputOptionB
                            placeholder='Enter option B... (e.g., "Apartment")'
                            value={optionB}
                            onChange={(e) => setOptionB(e.target.value)}
                        />
                    </StyledOptionBMain>
                </OptionsContainerMain>

                {/* The question that goes with the two options */}
                <StyledQuestionMain>
                    <StyledYOURQUESTION>Your Question</StyledYOURQUESTION>
                    <StyledInputQuestion
                        placeholder='Enter question... (e.g., "Which one would you rather have?")'
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                    />
                </StyledQuestionMain>

                {/* Action buttons */}
                <div>
                    <StyledPostButton onClick={handlePost}>Post</StyledPostButton>
                    <StyledClearButton onClick={handleClear}>Clear all</StyledClearButton>
                </div>

                {/* Success/error feedback, colored via the $success prop */}
                <StyledLastMessage $success={success}>{message}</StyledLastMessage>


            </PageContainer>
        </PageWrapper>
    );
}