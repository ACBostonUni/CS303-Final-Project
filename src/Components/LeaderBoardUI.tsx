// Made by Austin Camanez

"use client"

import {StyledPageTitle, StyledSubText, TitleContainer} from "../ComparisonCardStyles"
import styled from "styled-components";
import {Comparison} from "@/types";
import ComparisonCard from "@/Components/ComparisonCard";


const StyledMain = styled.div`

    align-items: center;
    text-align: center;
    background: linear-gradient(to bottom, #fafafa 7%, #93dfff 100%);
    padding: 1% 2%;
    min-height: 100vh; /*Fixes the issue where the content doesn't fill the screen all the way. */
    width: 100%;

`


const ComparisonCardContainer = styled.div`

    width: 90%;
    height: 100%;
   
    
    justify-content: center;
    align-items: center;
   
    
    display: grid;
    grid-template-columns: repeat(2, 1fr); /* Creates 2 equal-width columns 2 is two identical columns, 1fr means one fractional unit of horizontal space */
    gap: 1.6rem; /* Spacing between rows and columns */
    max-width: 100%; /* Keeps the grid from getting too wide */
    max-height: 100%; /* Same idea but with height ^^ */
    margin: 1% auto; /* Center grid on the page */
    padding: 3%; /* Padding  */
     
    
    background: #fafafa;
    border: transparent;
    border-radius: 15px;

    @media screen and (max-width: 800px){
        grid-template-columns: repeat(1, 1fr); // Change to a singular column for mobile version
    }
    

`

// New file but same concept, we are passing the returned Posts array from MongoDB and then mapping over it

                            // Grab the postsArray from the props    // Assert postsArray is an array of Comparison objects
export default function LeaderBoardUI({ postsArray }: { postsArray: Comparison[] }){

    return(

        <StyledMain>


            <TitleContainer>

                <StyledPageTitle>

                    Leaderboard

                </StyledPageTitle>

                <StyledSubText>
                    Check Out the Latest Posts, and Vote!
                </StyledSubText>
            </TitleContainer>



            <ComparisonCardContainer>
                {
                    // Map over the data, each post is a comparison type
                    postsArray.map((post: Comparison) => (


                    <ComparisonCard  key={post.id} {...post}/> // key is id, then pass over all other remaining attributes
                    ))
                }
            </ComparisonCardContainer>

        </StyledMain>

    );


}