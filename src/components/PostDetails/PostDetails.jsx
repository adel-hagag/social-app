import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { useParams } from 'react-router-dom'

import PostCard from '../PostCard/PostCard';
import LoaderPage from '../LoaderPage/LoaderPage';

export default function PostDetails() {
    const { id } = useParams()

    function getPostDetails(){
        return axios.get(`https://route-posts.routemisr.com/posts/${id}` , {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('tkn')}`
            }
        })
    }

  const { data , isLoading , isError , error}  = useQuery({
        queryKey: ['getPostDetails' , id ] , 
        queryFn: getPostDetails
    })

    const PostDetailsObj = data?.data.post


//   function getAllComments(){
//     return axios.get(`https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`,{
//        headers: {
//               Authorization: `Bearer ${localStorage.getItem('tkn')}`
//             }
//     })
//   }

// const { data:AllComments } = useQuery({
//   queryKey: ['getAllComments'],
//   queryFn: getAllComments

// })

// const allComments = AllComments?.data.data.comments

// console.log(allComments)




    if( isLoading){
      return <LoaderPage/>
    }
    
    if( isError){
      console.log('error' , error)
      return <h1>Error occured, please try again later... </h1>
    }

  return (
    <div className='w-1/2 mx-auto py-5'>
    
    <PostCard post={PostDetailsObj} isPostDetailsPage={true} queryKey={['getPostDetails' , id ]}
      />
    
    
    </div>
  )
}
