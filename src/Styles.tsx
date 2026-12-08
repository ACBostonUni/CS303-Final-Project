import styled from "styled-components"

{/* This is the shared styles file across the application. Any page can pull the same styles */}
// Made by Austin Camanez

/* */
export const TitleContainer = styled.div`

  text-align: center;
  padding: 2%;
  width: 70%;
  margin: 0 auto;
  
  border: transparent;
  border-radius: 30px;

`

export const StyledPageTitle = styled.h2`
  
  font-weight: bold;
  font-family: sans-serif;
    color: #171717;
  font-size: calc(11px + 2vw);
  margin: 0.5% auto 2.5% auto;

    @media screen and (max-width: 1400px){
        font-size: calc(20px + 2vw);
        white-space: pre-wrap;
    }
`

export const StyledSubText = styled.p`
  white-space: pre-wrap;
  color: rgb(100 116 139 / 0.98);
  font-size: calc(5px + 1.1vw);
    font-family: Arial, Helvetica, sans-serif;
  margin: 3% auto 1% auto;

  @media screen and (max-width: 800px){
        font-size: calc(10px + 1.1vw);
}
`



export const StyledCardDiv = styled.div`

    width: 100%;
    height: 100%;
    padding: 2%;
    margin: 3% auto;

    background-color: #F8FCFF;
    border: darkslategray 3px solid;
    border-radius: 30px;
    
    
    @media screen and (max-width: 800px){
        
        width: 98%;
        height: 98%;
        
    }


`

export const VoteContainer = styled.div`

    width: 100%;
    height: 43%;
    margin: 7% auto 0 auto;
    display: flex;
    flex-direction: row;

`

export const VoteButtonContainer = styled.div`

    
    display: flex;
    flex-direction: row;
    margin-top: 7%;
    width: 50%
    
`
export const VoteButton = styled.button`
    
    width: 50%;
    height: 80%;
    padding: 2%;
    
    background-color: #93dfff ;
    border: transparent;
    border-radius: 30px;
    margin: 0 6%;
    
    font-family: "Meiryo", sans-serif;
    font-size: calc(4px + 1.1vw);
    font-weight: bold;

    @media screen and (max-width: 800px){
        font-size: calc(8px + 1.1vw);
        width: 55%;

    }
`


export const VoteButtonClicked = styled.button`

    width: 50%;
    height: 80%;
    padding: 2%;

    background-color: #c793ff;
    border: transparent;
    border-radius: 30px;
    margin: 0 6%;

    font-family: "Meiryo", sans-serif;
    font-size: calc(4px + 1.1vw);
    font-weight: bold;


    @media screen and (max-width: 800px){
        font-size: calc(8px + 1.1vw);
        width: 55%;


    }

`

export const QuestionContainer = styled.div`
    width: 100%;
    display: flex;
    flex-direction: row;
    margin: 5% auto 0 auto;
    
    
    
`

export const QuestionDiv = styled.div`

    margin: 0 auto;
    width: 40%
    
`

export const OptionsDiv = styled.div`

    margin: 0 auto;

`

export const OptionsText = styled.p`

    color: #171717;
    font-size: calc(5px + 1.2vw);
    font-family: "Lucida Sans", sans-serif;
    font-weight: bold;
    
    @media screen and (max-width: 800px){
        font-size: calc(10px + 2vw);
        
        
    }
    
    
`

export const QuestionsText = styled.p`

    color: #171717;
    font-size: calc(4px + 1.1vw);
    font-family: Arial, Helvetica, sans-serif;
    
    
    @media screen and (max-width: 800px) {
        font-size: calc(8px + 2vw);
    }

`
export const VoteCountIndicatorBlue = styled.div`

    display: flex;
    width: 9%;
    height: 50%;


    background: #80ddff;
    border: transparent;
    border-radius: 100%;

    color: #171717;
    font-weight: bold;
    font-family: Arial, Helvetica, sans-serif;
    font-size: calc(5px + 1.2vw);
    
    margin: 0 auto 9% auto;
    
 
    align-items: center;
    justify-content: center;
    
    
    @media screen and (max-width: 800px) {
        
        font-size: calc(10px + 2vw);
        width: 10.5%;
    }

    

`

export const VoteCountIndicatorRed = styled.div`

    display: flex;
    width: 9%;
    height: 50%;


    background: #ff8080;
    border: transparent;
    border-radius: 100%;

    color: #171717;
    font-weight: bold;
    font-family: Arial, Helvetica, sans-serif;
    font-size: calc(5px + 1.2vw);

    margin: 0 auto 9% auto;


    align-items: center;
    justify-content: center;


    @media screen and (max-width: 800px) {

        font-size: calc(10px + 2vw);
        width: 10.5%;
    }
`