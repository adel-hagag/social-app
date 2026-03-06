import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query'
import axios from 'axios'
import React, { useState, useRef, useEffect } from 'react'
import {
  FaHeart,
  FaRegHeart,
  FaRegComment,
  FaShare,
  FaTimes
} from 'react-icons/fa'
import LoaderPage from '../LoaderPage/LoaderPage'
import { toast } from 'react-toastify'
import CommentCreation from '../CommentCreation/CommentCreation'


// ================= axios instance =================
const api = axios.create({
  baseURL: 'https://route-posts.routemisr.com',
  headers: {
    Authorization: `Bearer ${localStorage.getItem('tkn')}`
  }
})



// ================= skeleton =================
const PostSkeleton = () => (
  <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 animate-pulse">
    <div className="h-10 w-10 rounded-full bg-gray-700 mb-4" />
    <div className="h-60 bg-gray-700 rounded-xl" />
  </div>
)



// ================= fullscreen modal =================
const ImageModal = ({ src, onClose }) => {
  if (!src) return null
  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
      <FaTimes onClick={onClose} className="absolute top-6 right-6 text-3xl cursor-pointer" />
      <img src={src} className="max-h-[90%] max-w-[90%] object-contain" />
    </div>
  )
}



// ================= post card =================
const PostCard = ({ post }) => {

  const qc = useQueryClient()
  const [showImg, setShowImg] = useState(false)
  const [comment, setComment] = useState('')


  // -------- like mutation --------
  function handleAddLike() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${post._id}/like`,
      {}, // مفيش body
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('tkn')}`,
        },
      }
    );
  }

  const queryClient = useQueryClient();

  const { isPending, mutate } = useMutation({
    mutationFn: handleAddLike,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['getAllPosts'],
        exact: true,
      });
      toast.success('like added', { autoClose: 2000, closeOnClick: true });
    },
    onError: () => {
      toast.error('like not added', { autoClose: 2000, closeOnClick: true });
    },
  });
  // -------- comment mutation --------
  // const commentMutation = useMutation({
  //   mutationFn:()=>api.post(`/posts/${post._id}/comment`,{
  //     content:comment
  //   }),
  //   onSuccess:()=>{
  //     setComment('')
  //     qc.invalidateQueries(['posts'])
  //   }
  // })
  <CommentCreation />

  // -------- share --------
  const handleShare = async () => {
    const url = `${window.location.origin}/post/${post._id}`

    if (navigator.share) {
      navigator.share({ url })
    } else {
      await navigator.clipboard.writeText(url)
      alert('link copied')
    }
  }


  return (
    <>
      <div className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden">

        {/* header */}
        <div className="flex items-center gap-3 p-4">
          <img src={post?.user?.photo} className="w-10 h-10 rounded-full" />
          <div>
            <h4 className="font-semibold">{post?.user?.name}</h4>
            <p className="text-xs text-gray-400">
              {new Date(post?.createdAt).toLocaleString()}
            </p>
          </div>
        </div>


        {/* image */}
        {post.image && (
          <img
            src={post.image}
            onClick={() => setShowImg(true)}
            className="w-full max-h-[500px] object-cover cursor-pointer"
          />
        )}


        {/* stats */}
        <div className="px-4 pt-3 text-sm text-gray-300 flex gap-6">
          <span>{post.likesCount} Likes</span>
          <span>{post.commentsCount} Comments</span>
          <span>{post.sharesCount} Shares</span>
        </div>


        {/* actions */}
        <div className="flex border-t border-white/10 mt-3">

          <button
            onClick={() => mutate()}
            className="flex gap-2 flex-1 justify-center py-3 hover:bg-white/5"
          >
            <FaRegHeart />  Like
          </button>

          <button className="flex gap-2 flex-1 justify-center py-3 hover:bg-white/5">
            <FaRegComment /> Comment
          </button>

          <button
            onClick={handleShare}
            className="flex gap-2 flex-1 justify-center py-3 hover:bg-white/5"
          >
            <FaShare /> Share
          </button>

        </div>


        {/* ===== TOP COMMENT ===== */}
        {post.topComment && (
          <div className="px-4 py-3 border-t border-white/10 bg-white/5">
            <div className="flex gap-3">

              <img
                src={post?.topComment?.commentCreator?.photo}
                className="w-8 h-8 rounded-full"
              />

              <div>
                <p className="text-sm font-semibold">
                  {post?.topComment?.commentCreator?.name}
                </p>
                <p className="text-sm text-gray-300">
                  {post?.topComment?.content}
                </p>
              </div>

            </div>
          </div>
        )}


        {/* add comment */}
        <div className="flex gap-2 p-3 border-t border-white/10">
          <input
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="write comment..."
            className="flex-1 bg-white/10 rounded-lg px-3 py-2 outline-none"
          />
          <button
            onClick={() => mutate()}
            className="px-4 cursor-pointer bg-amber-500 rounded-lg"
          >
            send
          </button>
        </div>

      </div>

      <ImageModal src={showImg ? post.image : null} onClose={() => setShowImg(false)} />
    </>
  )
}




// ================= profile =================
export default function Profile() {

  const qc = useQueryClient()

  // ===== profile =====
  const { data: profileData, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: () => api.get('/users/profile-data')
  })

  const userId = profileData?.data?.data?.user._id


  // ===== infinite posts =====
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: postsLoading
  } = useInfiniteQuery({
    queryKey: ['posts'],
    enabled: !!userId,
    queryFn: ({ pageParam = 1 }) =>
      api.get(`/users/${userId}/posts?page=${pageParam}`)
        .then(res => ({
          posts: res.data.data.posts,
          nextPage: res.data.meta.pagination.nextPage
        })),
    getNextPageParam: (last) => last.nextPage
  })


  // ===== intersection observer =====
  const loadRef = useRef()
  useEffect(() => {
    const el = loadRef.current
    if (!el) return
    const ob = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasNextPage) {
        fetchNextPage()
      }
    })
    ob.observe(el)
    return () => ob.disconnect()
  }, [hasNextPage])


  if (isLoading) return <LoaderPage />

  const myProfile = profileData?.data?.data?.user
  const posts = data?.pages.flatMap(p => p.posts) || []


  return (
    <div className="min-h-screen bg-[#020617] text-white">

      <main className="max-w-2xl mx-auto py-10 px-6">

        {/* header */}
        <div className="flex gap-4 mb-10">
          <img src={myProfile?.photo} className="w-20 rounded-full" />
          <div>
            <h1 className="text-2xl font-bold">{myProfile.name}</h1>
            <p className="text-amber-400">{myProfile.username}</p>
          </div>
        </div>


        {/* posts */}
        <div className="space-y-6">
          {posts.map(p => <PostCard key={p._id} post={p} />)}
        </div>


        {/* skeleton loading more */}
        {isFetchingNextPage && <PostSkeleton />}

        {/* observer target */}
        <div ref={loadRef} className="h-10" />

      </main>
    </div>
  )
}