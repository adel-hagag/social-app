import { Card, CardHeader, CardBody, CardFooter, Divider, Image } from "@heroui/react";
import MyCardHeader from "../MyCardHeader/MyCardHeader";
import { Link } from 'react-router-dom';
import CardComment from "../CardComment/CardComment";
import CommentCreation from "../CommentCreation/CommentCreation";




const STATIC_IMAGE = "https://avatars.githubusercontent.com/u/86160567?s=200&v=4"

export default function PostCard({ post = {}, isPostDetailsPage = false, queryKey }) {
  const { body, image, user = {}, createdAt, comments, _id: id } = post
  const { name, photo, _id } = user

  const firstComment = comments?.[0]
  const commentsNumber = comments?.length
  // console.log(comments)
  // console.log(post.topComment)     






  return (
    <Card className="mt-5">


      <MyCardHeader name={name} photo={photo} createdAt={createdAt} userCardId={_id}

        cardId={id} cardType='post' />

      <Divider />

      <CardBody>
        <p>{body}</p>
        {image && <img src={image} alt={body} />}
      </CardBody>

      <Divider />

      <CardFooter className="flex justify-between">
        <div>
          <h6>👍like</h6>
        </div>
        <Divider orientation="vertical" className="h-5 w-0.5 bg-black" />

        <div>
          <h6>💬comment</h6>
        </div>

        <Divider orientation="vertical" className="h-5 w-0.5 bg-black" />

        <div>
          <h6>🔁share</h6>
        </div>

      </CardFooter>

      <CommentCreation image={image} cardId={id} queryKey={queryKey} />


      {!isPostDetailsPage && post?.topComment && <CardComment commentDetails={post?.topComment} />}

      {!isPostDetailsPage && post?.topComment && <Link className="text-center text-blue-500 cursor-pointer" to={`/postDetails/${id}`}>view more comments..</Link>}

      {isPostDetailsPage && commentsNumber > 0 && comments.map((comment) => {
        return <CardComment key={comment._id} commentDetails={comment} />
      })}

    </Card>
  );
}
