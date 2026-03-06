import React from 'react'
import MyCardHeader from '../MyCardHeader/MyCardHeader'


export default function CardComment({ commentDetails }) {


  return (
    <>

      <cardFooter className='flex flex-col gap-2 items-start' >
        <MyCardHeader

          createdAt={commentDetails.createdAt}
          name={commentDetails.commentCreator.name}
          photo={commentDetails.commentCreator.photo}
          userCardId={commentDetails.commentCreator._id}
          cardId={commentDetails.id}
          commentId={commentDetails._id}
          cardType='comment'

        />

        <p className='ms-3 mb-3'>{commentDetails.content}</p>

      </cardFooter>

    </>
  )
}
