import axios from 'axios'
import LoaderPage from '../LoaderPage/LoaderPage'
import PostCard from '../PostCard/PostCard';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet';
import PostCreation from '../PostCreation/PostCreation';
import ChangePasswordPage from '../ChangePassword/ChangePassword';


export default function Home() {

function getAllPosts(){
  return axios.get(`https://route-posts.routemisr.com/posts` , {
   headers:{
    Authorization: `Bearer ${localStorage.getItem('tkn')}`
   }
  })

}

const { data , isError , isLoading , error } = useQuery({
  queryKey: ['getAllPosts'],
  queryFn: getAllPosts

})

if( isLoading){
  return <LoaderPage/>
}

if( isError){
  console.log('error' , error)
  return <h1>Error occured, please try again later... </h1>
}

const allPosts = data?.data?.data?.posts

  return (
    <>
    <Helmet>
      <title>Home Page</title>
    </Helmet>
    
    <div className='min-h-screen w-1/2 mx-auto flex flex-col gap-5 '>
     <PostCreation /> 
     
    { allPosts?.map(post =>{
     return  <PostCard key={ post._id } post={post} queryKey={['getAllPosts']} />
    }) }
    </div>
    
    </>
  )
}
