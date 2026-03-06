import { Input } from '@heroui/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { useState } from 'react'
import { FaArrowRight } from 'react-icons/fa'


export default function CommentCreation({ queryKey, cardId }) {
  const [commmentValue, setcommmentValue] = useState('')
  // const [imageFile, setImageFile] = useState(null)

  function handleAddComment() {
    const commentObj = new FormData()

    commentObj.append('content', commmentValue)
    //  console.log(image)

    //  if(image){
    //   commentObj.append('image' , image)
    //  }

    return axios.post(`https://route-posts.routemisr.com/posts/${cardId}/comments`, commentObj, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('tkn')}`
      }
    })
  }

  const queryClientObj = useQueryClient()

  const { isPending, mutate } = useMutation({

    mutationFn: handleAddComment,
    onSuccess: () => {
      queryClientObj.invalidateQueries({ queryKey: queryKey })
      setcommmentValue('')
    }
  })



  //  function handleDeleteComment(){
  //   return axios.delete(`https://route-posts.routemisr.com/posts/${cardId}/comments/${commentId}`,{
  //      headers:{
  //       Authorization: `Bearer ${userToken}`
  //     }
  //   })
  //  }

  //  const queryClientObj = useQueryClient()

  //  const {  mutate:deleteComment } = useMutation({
  //   mutationFn: handleDeleteComment,
  //   onSuccess: ()=> {
  //     queryClientObj.invalidateQueries({queryKey:['getAllPosts']})
  //        toast.success('comment Deleted successfully' , { autoClose:2000 , closeOnClick: true })
  //   },
  //   onError: ()=>{
  //        toast.error('Error occured while deleted comment' , { autoClose:2000 , closeOnClick: true })
  //   }
  //  })


  return (
    <>

      <div className="p-2">

        <Input
          labelPlacement="outside"
          placeholder="Enter your comment here."
          endContent={
            <div onClick={isPending ? undefined : mutate} className='bg-blue-500 p-2 rounded-full text-white cursor-pointer'>
              <FaArrowRight />
            </div>
          }
          type="text"
          value={commmentValue}
          onChange={(e) => setcommmentValue(e.target.value)}
        />

      </div>



    </>
  )
}
