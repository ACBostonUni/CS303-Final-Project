import Image from "next/image";
import styles from "./page.module.css";

import Link from "next/link";
import PostForm from "@/Components/PostForm";
import styled from "styled-components";

const HeaderWrapper = styled.header`
    background-color: #171717;
    /*90% width*/
    width: 90%;
    /*vertical margin of (0) and horizontal margin in (auto)*/
    margin: 0 auto;
    /*font in form of [font-style] [font-variant] [font-weight] [font-size] [font-family]*/
    font: normal small-caps bold calc(2px + 2vw) Arial, "Helvetica Neue", Helvetica, sans-serif;
`;

const HeaderContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 5%;
    padding: 2%;
`;

const StyledTitle = styled.p`
    display: inline-block;
    color: #F3F4F6;
    font-variant: normal;
    font-weight: 700;
    font-size: calc(2px + 3vw);
`;

const StyledNav = styled.nav`
    display: inline-block;
    color: #F3F4F6;
    font-variant: normal;
    font-weight: 700;
    font-size: calc(2px + 2.5vw);
    a,
    a:visited {
        color: #F3F4F6;
    }
`;

export default function Home(){
  return(
      <>
        <HeaderWrapper>
          <HeaderContainer>
            <StyledTitle>COMPARISON APP</StyledTitle>
            <StyledNav>
              <Link href="/">Leaderboard</Link>
            </StyledNav>
          </HeaderContainer>
        </HeaderWrapper>
        <main>
          <PostForm />
        </main>
      </>
  );
}
