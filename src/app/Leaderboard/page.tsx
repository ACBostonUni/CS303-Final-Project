

import {StyledPageTitle, StyledSubText, TitleContainer} from "../../Styles"
import styled from "styled-components";
import {Comparison} from "@/types";
import ComparisonCard from "@/Components/ComparisonCard";
import getAllComparisons from "@/lib/getAllComparisons";

const StyledMain = styled.div`

    align-items: center;
    text-align: center;
    background: linear-gradient(to bottom, #fafafa 7%, #93dfff 100%);
    padding: 1% 2%;
    height: 100%;
    width: 100%;

`


const ComparisonCardContainer = styled.div`

    width: 90%;
    height: 100%;
   
    
    justify-content: center;
    align-items: center;
   

    
    display: grid;
    grid-template-columns: repeat(2, 1fr); /* Creates 2 equal-width columns */
    gap: 1.6rem;                             /* Spacing between rows and columns */
    max-width: 100%;                     /* Keeps the grid from getting too wide */
    max-height: 100%;
    margin: 1% auto;                        /* Centers the entire grid on the page */
    padding: 3%;                       /* Prevents cards from touching screen edges */
     
    background: #fafafa;
    border: transparent;
    border-radius: 15px;
    
    

`



export default function Leaderboard(){

    // Fetch the array of Data.
    //




    return(

        <StyledMain>


            <TitleContainer>

                <StyledPageTitle>

                    Leaderboard

                </StyledPageTitle>

                <StyledSubText>
                   Check Out the Latest Posts!
                </StyledSubText>
            </TitleContainer>



            <ComparisonCardContainer>

                {


                    // Map over the data, each post is a comparison type
                    //fetchedData.data.map((post: Comparison) => (
                       // <ComparisonCard key={post.id} {...post}/> // key is id, then pass over all other attributes
                    //))

                    // ^^^ Commented out for now, made an example data item below




                }

                <ComparisonCard id={1} optionA={"Porsche"} optionB={"Tesla"} question={"Which would you rather have?"} votedCountA={1} votedCountB={3}/>

                <ComparisonCard id={1} optionA={"Meal for 7"} optionB={"Grocery Bill"} question={"Which would you rather pay for?"} votedCountA={3} votedCountB={2}/>



                <ComparisonCard id={1} optionA={"Chocolate"} optionB={"Vanilla"} question={"Which a better ice cream flavor"} votedCountA={1} votedCountB={3}/>

                <ComparisonCard id={1} optionA={"Mcdonalds Mc Pick 2"} optionB={"Chilli's 3 for Me"} question={"Which would you rather have?"} votedCountA={3} votedCountB={2}/>


                <ComparisonCard id={1} optionA={"Porsche"} optionB={"Tesla"} question={"Which would you rather have?"} votedCountA={1} votedCountB={3}/>

                <ComparisonCard id={1} optionA={"Meal for 7"} optionB={"Grocery Bill"} question={"Which would you rather pay for?"} votedCountA={3} votedCountB={2}/>



                <ComparisonCard id={1} optionA={"Chocolate"} optionB={"Vanilla"} question={"Which a better ice cream flavor"} votedCountA={1} votedCountB={2}/>

                <ComparisonCard id={1} optionA={"Mcdonalds Mc Pick 2"} optionB={"Chilli's 3 for Me"} question={"Which would you rather have?"} votedCountA={1} votedCountB={3}/>



                <ComparisonCard id={1} optionA={"Meal for 7"} optionB={"Grocery Bill"} question={"Which would you rather pay for?"} votedCountA={3} votedCountB={2}/>


            </ComparisonCardContainer>

        </StyledMain>

    );


}