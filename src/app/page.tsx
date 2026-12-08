//MADE BY JORGE PEREIRAS
import PostForm from "@/Components/PostForm";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Create A Post',
};
export default function Home(){
  return(
      <>
          <PostForm />
      </>
  );
}
