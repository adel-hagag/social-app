import { CardHeader } from '@heroui/react'
import React, { useContext, useState, useEffect } from 'react'
import { authContext } from '../Context/AuthContext'
import axios from 'axios'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { HiDotsVertical } from "react-icons/hi";
import { MdOutlineEdit, MdDelete } from "react-icons/md";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";

const STATIC_IMAGE = "https://avatars.githubusercontent.com/u/86160567?s=200&v=4"

export default function MyCardHeader({
  name,
  photo,
  createdAt,
  userCardId,
  cardId,
  postId,
  cardType,
  initialText = ""
}) {

  const { userId, userToken } = useContext(authContext)
  const queryClient = useQueryClient()

  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(initialText)
  const [editImage, setEditImage] = useState(null)

  const isThisCard = userCardId === userId

  /* لما يفتح المودال يحط النص القديم */
  useEffect(() => {
    if (isEditing) {
      setEditValue(initialText || '')
    }
  }, [isEditing, initialText])

  /* =================  get posts comments ================= */

  // function getPostComments() {
  //   return axios.get(`https://route-posts.routemisr.com/posts/${cardId}/comments?page=1&limit=10`, {
  //     headers: {
  //       Authorization: `Bearer ${localStorage.getItem("tkn")}`,
  //     },
  //   });
  // }

  // const { data } = useQuery({
  //   queryKey: ['getAllPosts'],
  //   queryFn: getPostComments

  // })

  // const id = data?.data?.data?.comments?.[0]._id


  /* ================= DELETE ================= */

  const deleteUrl =
    cardType === "post"
      ? `https://route-posts.routemisr.com/posts/${cardId}`
      : `https://route-posts.routemisr.com/posts/${cardId}/comments/${cardId}`

  const deleteMutation = useMutation({
    mutationFn: () =>
      axios.delete(deleteUrl, {
        headers: { Authorization: `Bearer ${userToken}` }
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getAllPosts'] })
      toast.success(`${cardType} deleted successfully`)
    }
  })

  /* ================= EDIT ================= */

  const editUrl =
    cardType === "post"
      ? `https://route-posts.routemisr.com/posts/${cardId}`
      : `https://route-posts.routemisr.com/posts/${postId}/comments/${cardId}`

  const editMutation = useMutation({
    mutationFn: () => {

      const formData = new FormData()

      // 🟢 لو فيه نص بس
      if (editValue.trim() !== "") {
        if (cardType === "post") {
          formData.append("body", editValue)
        } else {
          formData.append("content", editValue)
        }
      }

      // 🟢 لو فيه صورة بس
      if (editImage) {
        formData.append("image", editImage)
      }

      return axios.put(editUrl, formData, {
        headers: {
          Authorization: `Bearer ${userToken}`,
          "Content-Type": "multipart/form-data"
        }
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getAllPosts'] })
      toast.success(`${cardType} updated successfully`)
      setIsEditing(false)
      setEditImage(null)
    },
    onError: () => {
      toast.error("Update failed")
    }
  })

  return (
    <>
      <CardHeader className="flex justify-between items-center px-4 py-3">

        <div className='flex gap-3 items-center'>
          <img
            alt="user"
            src={photo}
            onError={(e) => { e.target.src = STATIC_IMAGE }}
            className="w-11 h-11 rounded-full object-cover border border-gray-200 shadow-sm"
          />

          <div className="flex flex-col">
            <p className="text-[15px] font-semibold text-gray-900">
              {name}
            </p>
            <p className="text-xs text-gray-400">
              {createdAt}
            </p>
          </div>
        </div>

        {isThisCard && (
          <Dropdown>
            <DropdownTrigger>
              <HiDotsVertical className="cursor-pointer text-xl text-gray-500 hover:text-black transition" />
            </DropdownTrigger>

            <DropdownMenu className="rounded-2xl shadow-xl bg-white/90 backdrop-blur-md">

              <DropdownItem
                key="delete"
                onClick={() => deleteMutation.mutate()}
                className="flex gap-2 items-center text-red-500"
              >
                <MdDelete size={18} />
                Delete
              </DropdownItem>

              <DropdownItem
                key="edit"
                onClick={() => setIsEditing(true)}
                className="flex gap-2 items-center"
              >
                <MdOutlineEdit size={18} />
                Edit
              </DropdownItem>


            </DropdownMenu>
          </Dropdown>
        )}
      </CardHeader>

      {/* ================= Modal ================= */}

      {isEditing && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6">

            <h2 className="text-lg font-semibold mb-4">
              Edit {cardType}
            </h2>

            <textarea
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              className="w-full border border-gray-200 rounded-2xl p-3 text-sm focus:ring-2 focus:ring-black outline-none"
              rows={4}
            />

            <input
              type="file"
              onChange={(e) => setEditImage(e.target.files[0])}
              className="mt-3 text-sm"
            />

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() => setIsEditing(false)}
                className="px-5 py-2 rounded-full text-sm bg-gray-100 hover:bg-gray-200 transition"
              >
                Cancel
              </button>

              <button
                onClick={() => editMutation.mutate()}
                className="px-5 py-2 rounded-full text-sm bg-black text-white hover:opacity-90 transition"
              >
                Save
              </button>

            </div>
          </div>
        </div>
      )}
    </>
  )
}