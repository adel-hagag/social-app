import { useRef, useState } from 'react'
import { Avatar, Card, Textarea } from '@heroui/react';
import { CardBody } from '@heroui/react';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@heroui/react";
import { IoCloseCircleOutline } from 'react-icons/io5';
import axios from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { LuImagePlus } from "react-icons/lu";

export default function PostCreation() {

  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();

  const [imagePreview, setimagePreview] = useState(null)
  const imageInput = useRef(null)
  const captionInput = useRef(null)

  function handleChangeImage(e) {
    setimagePreview(URL.createObjectURL(e.target.files[0]))
  }

  function handleClearImage() {
    setimagePreview(null)
    imageInput.current.value = ''
  }

  function handleCreatePost() {
    const postObj = new FormData()

    if (imageInput.current.value) {
      postObj.append('image', imageInput.current.files[0])
    }

    if (captionInput.current.value) {
      postObj.append('body', captionInput.current.value)
    }




    return axios.post(`https://route-posts.routemisr.com/posts`, postObj, {

      headers: {
        Authorization: `Bearer ${localStorage.getItem('tkn')}`
      }
    })
  }

  const queryClient = useQueryClient()

  const { isPending, mutate, status } = useMutation({
    mutationFn: handleCreatePost,

    onSuccess: () => {
      handleClearImage()

      captionInput.current.value = ''
      onClose()
      queryClient.invalidateQueries({ queryKey: ['getAllPosts'], exact: true })
      toast.success('Post created successfully', { autoClose: 2000, closeOnClick: true })
    },
    onError: () => {
      toast.error('Post not created', { autoClose: 2000 })
      reset()
      toast.error('Post not created', { autoClose: 2000, closeOnClick: true })
    }
  })

  console.log(status)

  return (
    <>
      <Card className='bg-black/20  mt-6'>
        <CardBody className='flex flex-row items-center gap-0.5'>
          <Avatar
            isBordered
            className="w-fit"
            size="sm"
            src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
          />

          <div onClick={onOpen} className='bg-gray-700/60 cursor-pointer w-full ms-2 flex p-2 text-[#d0cece]
            rounded-2xl items-center hover:bg-gray-700/90'>
            <p>Whats on your mind, Adel </p>
          </div>
        </CardBody>
      </Card>


      <Modal isOpen={isOpen} onClose={onClose} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Create Post</ModalHeader>
              <ModalBody>
                <div className='flex items-center gap-2'>
                  <Avatar
                    isBordered
                    className="w-fit"
                    size="sm"
                    src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                  />

                  <h2>adel mohamed</h2>
                </div>
                <Textarea ref={captionInput} placeholder='Whats on your mind, adel' />


                {imagePreview && <div className='relative'>
                  <img src={imagePreview} alt="heroui hero image" className='rounded-lg' />
                  <IoCloseCircleOutline onClick={handleClearImage} className='absolute top-2 right-2 z-9999 text-white cursor-pointer text-2xl ' />

                </div>}
              </ModalBody>

              <ModalFooter className='flex items-center'>
                <label>
                  <LuImagePlus className='text-blue-500 text-xl cursor-pointer' />
                  <input type="file" hidden ref={imageInput} onChange={handleChangeImage} />
                </label>
                <Button color="danger" onPress={onClose}>
                  Close
                </Button>
                <Button color="primary" isDisabled={isPending} onPress={mutate}>
                  Post
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

    </>
  )
}
